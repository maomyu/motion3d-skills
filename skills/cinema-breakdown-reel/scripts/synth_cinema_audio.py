#!/usr/bin/env python3
"""
Cinema Breakdown Reel — 100% Offline Procedural Architectural Film Audio Engine
Generates a deterministic 48kHz stereo soundtrack + beat-synced optical/UI micro-foley
driven by optional --choreography <json> cues, and masters it via two-pass FFmpeg
EBU R128 loudnorm to -14.0 LUFS (True Peak <= -1.0 dBTP).

Zero external APIs, zero copyrighted loops, MIT licensed.
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
import numpy as np


SR = 48000


def note_freq(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def smoothstep(edge0: float, edge1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - edge0) / max(1e-9, (edge1 - edge0)), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def add_felt_piano_note(
    buf_l: np.ndarray,
    buf_r: np.ndarray,
    start_s: float,
    midi: float,
    amp: float,
    decay_s: float = 2.6,
    pan: float = 0.0,
) -> None:
    """Warm felt-piano voice with muted upper partials and subtle stereo shimmer."""
    n_total = len(buf_l)
    i0 = int(round(start_s * SR))
    dur_s = min(decay_s * 2.6, (n_total - i0) / SR)
    if i0 < 0 or i0 >= n_total or dur_s <= 0.02:
        return
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    f0 = note_freq(midi)

    atk = 1.0 - np.exp(-t / 0.018)
    dec = 0.72 * np.exp(-t / decay_s) + 0.28 * np.exp(-t / (decay_s * 0.34))
    env = atk * dec

    sig_l = (
        1.00 * np.sin(2.0 * np.pi * (f0 - 0.18) * t)
        + 0.30 * np.sin(2.0 * np.pi * (f0 * 2.0 - 0.25) * t + 0.4) * np.exp(-t / (decay_s * 0.7))
        + 0.09 * np.sin(2.0 * np.pi * (f0 * 3.0) * t + 1.1) * np.exp(-t / (decay_s * 0.45))
        + 0.025 * np.sin(2.0 * np.pi * (f0 * 4.0) * t + 2.0) * np.exp(-t / (decay_s * 0.28))
    )
    sig_r = (
        1.00 * np.sin(2.0 * np.pi * (f0 + 0.18) * t + 0.06)
        + 0.30 * np.sin(2.0 * np.pi * (f0 * 2.0 + 0.25) * t + 0.52) * np.exp(-t / (decay_s * 0.7))
        + 0.09 * np.sin(2.0 * np.pi * (f0 * 3.0) * t + 1.25) * np.exp(-t / (decay_s * 0.45))
        + 0.025 * np.sin(2.0 * np.pi * (f0 * 4.0) * t + 2.15) * np.exp(-t / (decay_s * 0.28))
    )

    pan_l = np.cos((pan + 1.0) * np.pi * 0.25)
    pan_r = np.sin((pan + 1.0) * np.pi * 0.25)
    end = min(n_total, i0 + n)
    m = end - i0
    buf_l[i0:end] += amp * pan_l * env[:m] * sig_l[:m]
    buf_r[i0:end] += amp * pan_r * env[:m] * sig_r[:m]


def add_warm_pad(buf_l: np.ndarray, buf_r: np.ndarray, duration: float) -> None:
    """Continuous warm gallery sub-harmonic pad shifting cleanly across the 4 acts."""
    n = len(buf_l)
    t = np.arange(n, dtype=np.float64) / SR
    scale = duration / 18.0

    segments = [
        (0.0, 2.7 * scale, [50, 57, 66]),
        (2.4 * scale, 7.2 * scale, [47, 54, 62]),
        (6.8 * scale, 11.6 * scale, [43, 55, 62]),
        (11.2 * scale, 13.6 * scale, [45, 57, 64]),
        (13.2 * scale, duration, [50, 57, 66, 69]),
    ]

    lfo = 0.88 + 0.12 * np.sin(2.0 * np.pi * 0.19 * t + 0.4)
    for s0, s1, notes in segments:
        fade_in = smoothstep(s0, s0 + 0.75, t) if s0 > 0.0 else smoothstep(0.0, 0.18, t)
        fade_out = 1.0 - smoothstep(max(s0 + 0.1, s1 - 0.85), s1, t)
        env = fade_in * fade_out * lfo
        for idx, midi in enumerate(notes):
            f = note_freq(midi)
            w = 0.046 / (1.0 + 0.28 * idx)
            buf_l += w * env * (np.sin(2.0 * np.pi * (f - 0.28) * t) + 0.16 * np.sin(4.0 * np.pi * f * t))
            buf_r += w * env * (np.sin(2.0 * np.pi * (f + 0.28) * t + 0.35) + 0.16 * np.sin(4.0 * np.pi * f * t + 0.2))


def bandpass_fft(x: np.ndarray, low_hz: float, high_hz: float) -> np.ndarray:
    freqs = np.fft.rfftfreq(len(x), d=1.0 / SR)
    spec = np.fft.rfft(x)
    mask = smoothstep(low_hz * 0.75, low_hz, freqs) * (1.0 - smoothstep(high_hz, high_hz * 1.3, freqs))
    return np.fft.irfft(spec * mask, n=len(x))


def add_drafting_snap(buf_l: np.ndarray, buf_r: np.ndarray, start_s: float, rng: np.random.Generator, amp: float = 0.14) -> None:
    """Crisp architectural paper / brass drafting-scale snap at 2D Plan reveal."""
    i0 = int(round(start_s * SR))
    n = int(round(0.16 * SR))
    if i0 < 0 or i0 + n >= len(buf_l):
        return
    t = np.arange(n, dtype=np.float64) / SR
    noise = bandpass_fft(rng.standard_normal(n), 1100.0, 4200.0)
    env = (1.0 - np.exp(-t / 0.0025)) * np.exp(-t / 0.028)
    body = 0.45 * np.sin(2.0 * np.pi * 520.0 * t) * np.exp(-t / 0.018)
    sig = amp * (noise * env + body)
    buf_l[i0:i0 + n] += sig * 0.96
    buf_r[i0:i0 + n] += sig * 1.04


def add_optical_sweep(
    buf_l: np.ndarray,
    buf_r: np.ndarray,
    start_s: float,
    dur_s: float,
    rng: np.random.Generator,
    amp: float = 0.10,
    center_pitch: float = 1174.66,
) -> None:
    """Silky left-to-right airy optical pass sweep with gentle glass harmonic shimmer."""
    i0 = int(round(start_s * SR))
    n = int(round(dur_s * SR))
    if i0 < 0 or i0 + n >= len(buf_l):
        return
    t = np.arange(n, dtype=np.float64) / SR
    u = t / max(1e-6, dur_s)
    bell = np.sin(np.pi * u) ** 1.7

    raw = rng.standard_normal(n)
    air = bandpass_fft(raw, 650.0, 3200.0)
    f_sweep = center_pitch * (0.94 + 0.12 * u)
    phase = 2.0 * np.pi * np.cumsum(f_sweep) / SR
    shimmer = 0.22 * np.sin(phase) + 0.09 * np.sin(phase * 1.5)

    sig = amp * bell * (0.78 * air + shimmer)
    pan_l = np.cos(u * np.pi * 0.45 + 0.05)
    pan_r = np.sin(u * np.pi * 0.45 + 0.05)
    buf_l[i0:i0 + n] += sig * pan_l
    buf_r[i0:i0 + n] += sig * pan_r


def add_micro_click(buf_l: np.ndarray, buf_r: np.ndarray, start_s: float, rng: np.random.Generator, amp: float = 0.13, pitch: float = 2150.0) -> None:
    """Restrained Swiss tactile precision tick for Take Control UI interactions."""
    i0 = int(round(start_s * SR))
    n = int(round(0.055 * SR))
    if i0 < 0 or i0 + n >= len(buf_l):
        return
    t = np.arange(n, dtype=np.float64) / SR
    env = (1.0 - np.exp(-t / 0.0012)) * np.exp(-t / 0.0085)
    tone = 0.72 * np.sin(2.0 * np.pi * pitch * t) + 0.35 * np.sin(2.0 * np.pi * (pitch * 1.62) * t)
    transient = 0.35 * bandpass_fft(rng.standard_normal(n), 1800.0, 5200.0) * np.exp(-t / 0.004)
    sig = amp * (tone * env + transient)
    buf_l[i0:i0 + n] += sig * 0.98
    buf_r[i0:i0 + n] += sig * 1.02


def apply_architectural_reverb(buf_l: np.ndarray, buf_r: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Subtle multi-tap early reflections + spacious timber-gallery hall decay."""
    taps = [
        (0.029, 0.22, 0.18),
        (0.053, 0.16, 0.21),
        (0.089, 0.14, 0.12),
        (0.141, 0.10, 0.13),
        (0.211, 0.08, 0.07),
        (0.317, 0.05, 0.06),
        (0.449, 0.03, 0.03),
    ]
    out_l = buf_l.copy()
    out_r = buf_r.copy()
    n = len(buf_l)
    for delay_s, gl, gr in taps:
        d = int(round(delay_s * SR))
        if d < n:
            out_l[d:] += gl * buf_l[:-d] + 0.35 * gr * buf_r[:-d]
            out_r[d:] += gr * buf_r[:-d] + 0.35 * gl * buf_l[:-d]
    return out_l, out_r


def write_wav_stereo_16(path: str, left: np.ndarray, right: np.ndarray) -> None:
    interleaved = np.empty(len(left) * 2, dtype=np.float64)
    interleaved[0::2] = left
    interleaved[1::2] = right
    clipped = np.clip(interleaved, -0.995, 0.995)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def master_loudnorm_two_pass(raw_wav: str, out_wav: str, target_i: float = -14.0, target_tp: float = -1.5, target_lra: float = 7.0) -> dict:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg is required for loudnorm mastering")

    cmd1 = [
        ffmpeg, "-y", "-hide_banner", "-i", raw_wav,
        "-af", f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json",
        "-f", "null", "-",
    ]
    p1 = subprocess.run(cmd1, capture_output=True, text=True, check=True)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if not m:
        raise RuntimeError("Failed to parse loudnorm pass-1 JSON stats")
    stats1 = json.loads(m.group(0))

    af2 = (
        f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:linear=true:"
        f"measured_I={stats1['input_i']}:measured_LRA={stats1['input_lra']}:"
        f"measured_TP={stats1['input_tp']}:measured_thresh={stats1['input_thresh']}:"
        f"offset={stats1['target_offset']}:print_format=json"
    )
    os.makedirs(os.path.dirname(os.path.abspath(out_wav)), exist_ok=True)
    cmd2 = [
        ffmpeg, "-y", "-hide_banner", "-i", raw_wav,
        "-af", af2,
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le",
        out_wav,
    ]
    p2 = subprocess.run(cmd2, capture_output=True, text=True, check=True)
    m2 = re.search(r"\{[^{}]*\"output_i\"[^{}]*\}", p2.stderr, re.S)
    stats2 = json.loads(m2.group(0)) if m2 else stats1
    return {
        "input_i_lufs": float(stats1["input_i"]),
        "output_i_lufs": float(stats2.get("output_i", target_i)),
        "output_tp_dbtp": float(stats2.get("output_tp", target_tp)),
        "output_lra": float(stats2.get("output_lra", target_lra)),
    }


def load_cues(choreo_path: str | None, dur: float) -> dict:
    scale = dur / 18.0
    defaults = {
        "draftingSnapSec": 2.5 * scale,
        "sweeps": [
            {"start": 4.48 * scale, "duration": 1.05, "pitch": 987.77},
            {"start": 7.18 * scale, "duration": 1.05, "pitch": 1108.73},
            {"start": 8.48 * scale, "duration": 1.05, "pitch": 1174.66},
            {"start": 9.88 * scale, "duration": 1.20, "pitch": 1318.51},
        ],
        "duskChimeSec": 11.45 * scale,
        "clicks": [
            {"time": 13.70 * scale, "pitch": 1950.0, "amp": 0.10},
            {"time": 14.85 * scale, "pitch": 2280.0, "amp": 0.13},
            {"time": 16.00 * scale, "pitch": 2480.0, "amp": 0.13},
            {"time": 16.85 * scale, "pitch": 2180.0, "amp": 0.13},
        ],
    }
    if not choreo_path:
        return defaults
    choreo = json.load(open(choreo_path, "r", encoding="utf-8"))
    cues = choreo.get("audioCues")
    if not isinstance(cues, dict):
        return defaults
    return {
        "draftingSnapSec": cues.get("draftingSnapSec", defaults["draftingSnapSec"]),
        "sweeps": cues.get("sweeps", defaults["sweeps"]),
        "duskChimeSec": cues.get("duskChimeSec", defaults["duskChimeSec"]),
        "clicks": cues.get("clicks", defaults["clicks"]),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize deterministic 48kHz stereo cinema breakdown audio (-14 LUFS).")
    parser.add_argument("--duration", type=float, default=None, help="Duration in seconds (defaults to choreography duration or 18.0)")
    parser.add_argument("--choreography", default=None, help="Optional choreography JSON supplying audioCues and duration")
    parser.add_argument("--out", required=True, help="Output mastered WAV path")
    parser.add_argument("--seed", type=int, default=20261218, help="Deterministic RNG seed")
    parser.add_argument("--target-lufs", type=float, default=-14.0, help="Target integrated loudness (LUFS)")
    args = parser.parse_args()

    choreo_dur = None
    if args.choreography:
        if not os.path.exists(args.choreography):
            print(f"Error: choreography file not found: {args.choreography}", file=sys.stderr)
            return 1
        choreo_dur = json.load(open(args.choreography, "r", encoding="utf-8")).get("duration")

    dur = max(4.0, float(args.duration if args.duration is not None else (choreo_dur or 18.0)))
    cues = load_cues(args.choreography, dur)
    n_samples = int(round(dur * SR))
    rng = np.random.default_rng(args.seed)

    buf_l = np.zeros(n_samples, dtype=np.float64)
    buf_r = np.zeros(n_samples, dtype=np.float64)

    # 1. Warm architectural gallery pad
    add_warm_pad(buf_l, buf_r, dur)

    # 2. Felt-piano architectural motif synced across all 4 acts
    sc = dur / 18.0
    piano_events = [
        (0.02 * sc, 50, 0.24, 3.2, -0.25),
        (0.06 * sc, 57, 0.20, 3.0, 0.15),
        (0.14 * sc, 66, 0.18, 2.8, -0.10),
        (0.45 * sc, 73, 0.15, 2.6, 0.30),
        (1.15 * sc, 76, 0.13, 2.4, -0.20),
        (1.85 * sc, 69, 0.14, 2.2, 0.20),

        (2.50 * sc, 47, 0.24, 3.0, -0.20),
        (2.58 * sc, 62, 0.17, 2.5, 0.18),
        (3.28 * sc, 66, 0.16, 2.4, -0.28),
        (3.95 * sc, 71, 0.15, 2.3, 0.25),
        (4.60 * sc, 74, 0.17, 2.6, -0.15),
        (5.55 * sc, 69, 0.14, 2.4, 0.22),
        (6.30 * sc, 66, 0.13, 2.3, -0.18),

        (7.00 * sc, 43, 0.25, 3.2, -0.22),
        (7.25 * sc, 62, 0.17, 2.6, 0.15),
        (8.05 * sc, 66, 0.16, 2.5, -0.25),
        (8.55 * sc, 71, 0.18, 2.7, 0.25),
        (9.35 * sc, 74, 0.16, 2.6, -0.18),
        (9.95 * sc, 45, 0.24, 3.0, -0.15),
        (10.05 * sc, 69, 0.19, 2.8, 0.22),
        (10.75 * sc, 73, 0.17, 2.7, -0.20),
        (11.45 * sc, 76, 0.20, 3.2, 0.18),
        (11.55 * sc, 64, 0.18, 3.1, -0.22),
        (12.35 * sc, 69, 0.15, 2.6, 0.15),

        (13.40 * sc, 50, 0.26, 3.6, -0.18),
        (13.50 * sc, 66, 0.19, 3.2, 0.20),
        (14.15 * sc, 73, 0.17, 3.0, -0.22),
        (14.85 * sc, 76, 0.16, 2.8, 0.25),
        (16.00 * sc, 74, 0.17, 2.6, -0.18),
        (16.85 * sc, 50, 0.23, 2.4, 0.0),
        (16.88 * sc, 66, 0.18, 2.2, -0.15),
        (16.92 * sc, 76, 0.15, 2.1, 0.15),
    ]
    for start_s, midi, amp, dec, pan in piano_events:
        if start_s < dur - 0.2:
            add_felt_piano_note(buf_l, buf_r, start_s, midi, amp, dec, pan)

    # 3. Architectural reverb on tonal bed before dry foley clicks
    buf_l, buf_r = apply_architectural_reverb(buf_l, buf_r)

    # 4. Beat-synced micro-foley driven by choreography cues
    if cues.get("draftingSnapSec") is not None:
        add_drafting_snap(buf_l, buf_r, float(cues["draftingSnapSec"]), rng, amp=0.14)

    for sw in cues.get("sweeps", []):
        add_optical_sweep(
            buf_l, buf_r,
            float(sw["start"]),
            float(sw.get("duration", 1.05)),
            rng,
            amp=float(sw.get("amp", 0.10)),
            center_pitch=float(sw.get("pitch", 1174.66)),
        )

    if cues.get("duskChimeSec") is not None:
        add_felt_piano_note(buf_l, buf_r, float(cues["duskChimeSec"]), 81, 0.08, 1.8, 0.12)

    for ck in cues.get("clicks", []):
        add_micro_click(
            buf_l, buf_r,
            float(ck["time"]),
            rng,
            amp=float(ck.get("amp", 0.13)),
            pitch=float(ck.get("pitch", 2180.0)),
        )

    # 5. Gentle soft saturation + crisp zero-pop start/end envelopes
    t_all = np.arange(n_samples, dtype=np.float64) / SR
    edge_env = smoothstep(0.0, 0.035, t_all) * (1.0 - smoothstep(dur - 0.42, dur - 0.015, t_all))
    buf_l = np.tanh(buf_l * edge_env * 1.15) * 0.85
    buf_r = np.tanh(buf_r * edge_env * 1.15) * 0.85

    with tempfile.TemporaryDirectory(prefix="cbr-audio-") as tmpdir:
        raw_wav = os.path.join(tmpdir, "raw.wav")
        write_wav_stereo_16(raw_wav, buf_l, buf_r)
        stats = master_loudnorm_two_pass(raw_wav, args.out, target_i=args.target_lufs, target_tp=-1.5, target_lra=7.0)

    print(json.dumps({
        "ok": True,
        "out": os.path.abspath(args.out),
        "duration_s": dur,
        "sample_rate": SR,
        "channels": 2,
        "clicks_count": len(cues.get("clicks", [])),
        **stats,
    }, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
