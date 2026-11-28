"""Generates the commercial's royalty-free sound design (100% synthesized).

Run:  python3 scripts/make_sfx.py   (needs numpy, scipy, ffmpeg)
Outputs MP3 files into public/sfx/.
"""
import os
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)


def lp(x, f):
    return sosfilt(butter(2, f, btype="low", fs=SR, output="sos"), x)


def hp(x, f):
    return sosfilt(butter(2, f, btype="high", fs=SR, output="sos"), x)


def reverb(x, sec=2.0, mix=0.3):
    n = int(sec * SR)
    ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n))
    ir = lp(ir, 6000)
    wet = fftconvolve(x, ir)[: len(x) + n]
    dry = np.concatenate([x, np.zeros(n)])
    wet /= np.max(np.abs(wet)) + 1e-9
    return dry * (1 - mix) + wet * mix * np.max(np.abs(x))


def sweep_sine(f0, f1, sec, curve=2.0):
    tt = t(sec)
    f = f0 + (f1 - f0) * (tt / sec) ** curve
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def save(name, x, stereo_width=0.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    if stereo_width:
        d = int(0.012 * SR)
        r = np.concatenate([np.zeros(d), x])[: len(x)]
        x = np.stack([x, x * (1 - stereo_width) + r * stereo_width], axis=1)
    wav = os.path.join(OUT, name + ".wav")
    wavfile.write(wav, SR, (x * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-b:a", "192k",
                    os.path.join(OUT, name + ".mp3")], check=True)
    os.remove(wav)
    print("made", name)


# Dark cinematic drone bed (35s)
tt = t(35)
drone = np.zeros_like(tt)
for f, a in [(55, 1.0), (55.4, 0.8), (82.4, 0.5), (110, 0.35), (164.8, 0.18)]:
    drone += a * np.sin(2 * np.pi * f * tt + rng.uniform(0, 6))
air = lp(rng.standard_normal(len(tt)), 900) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * tt))
drone = (drone + air) * np.minimum(1, tt / 3) * np.minimum(1, (35 - tt) / 2)
save("drone", reverb(drone, 3, 0.35), 0.6)

# Clock tick
tk = t(0.12)
tick = np.sin(2 * np.pi * 2400 * tk) * np.exp(-tk * 90) + bp(rng.standard_normal(len(tk)), 2000, 7000) * np.exp(-tk * 200) * 0.6
save("tick", tick)

# Heartbeat (lub-dub)
hb = np.zeros(int(0.9 * SR))
for start, amp in [(0.0, 1.0), (0.22, 0.75)]:
    seg = sweep_sine(90, 38, 0.25, 0.7) * np.exp(-t(0.25) * 16) * amp
    i = int(start * SR)
    hb[i:i + len(seg)] += seg
save("heartbeat", lp(hb, 300))

# Notification chime
ch = t(0.9)
chime = 0.0
for f, d in [(1318.5, 0.0), (1760, 0.09)]:
    s = np.sin(2 * np.pi * f * ch) * np.exp(-np.maximum(ch - d, 0) * 6) * (ch >= d)
    chime = chime + s
save("chime", reverb(chime, 1.2, 0.25), 0.4)

# Whoosh
wl = 0.9
w = rng.standard_normal(int(wl * SR))
env = np.sin(np.pi * np.linspace(0, 1, len(w))) ** 2
centers = 300 + 3500 * np.sin(np.pi * np.linspace(0, 1, len(w)))
chunks = []
step = 1024
for i in range(0, len(w), step):
    c = centers[i]
    chunks.append(bp(w[i:i + step], max(80, c * 0.5), min(18000, c * 1.6)))
save("whoosh", np.concatenate(chunks) * env, 0.7)

# Cinematic impact / boom
il = 3.0
ti = t(il)
boom = sweep_sine(70, 28, il, 0.4) * np.exp(-ti * 1.6)
crack = hp(rng.standard_normal(len(ti)), 1500) * np.exp(-ti * 35) * 0.7
save("impact", reverb(boom + crack, 2.5, 0.4), 0.5)

# Riser (2.5s)
rl = 2.5
tr = t(rl)
riser = sweep_sine(180, 1600, rl, 2.2) * 0.5 + hp(rng.standard_normal(len(tr)), 2500) * (tr / rl) ** 2 * 0.6
riser *= (tr / rl) ** 1.6
save("riser", reverb(riser, 1.0, 0.25), 0.6)

# Digital glitch
gl = np.zeros(int(0.45 * SR))
pos = 0
while pos < len(gl) - 800:
    n = int(rng.integers(300, 2200))
    burst = np.sign(np.sin(2 * np.pi * rng.uniform(80, 900) * t(n / SR))) * rng.uniform(0.3, 1)
    gl[pos:pos + n] = burst[: len(gl) - pos]
    pos += n + int(rng.integers(0, 1500))
save("glitch", lp(gl, 5000) * 0.8)

# Success sparkle (arpeggio)
sp = np.zeros(int(1.6 * SR))
for k, f in enumerate([1046.5, 1318.5, 1568, 2093]):
    i = int(k * 0.07 * SR)
    seg = np.sin(2 * np.pi * f * t(1.2)) * np.exp(-t(1.2) * 4.5)
    sp[i:i + len(seg)] += seg
save("sparkle", reverb(sp, 1.5, 0.35), 0.5)

# Cinematic pulse beat (100 BPM, 16s) for the reveal -> CTA
bl = 16
tb = t(bl)
beat = np.zeros_like(tb)
spb = 60 / 100
kick = sweep_sine(120, 42, 0.35, 0.5) * np.exp(-t(0.35) * 9)
hat = hp(rng.standard_normal(int(0.05 * SR)), 7000) * np.exp(-t(0.05) * 80) * 0.25
k = 0
while k * spb < bl - 0.4:
    i = int(k * spb * SR)
    beat[i:i + len(kick)] += kick
    j = int((k + 0.5) * spb * SR)
    if j + len(hat) < len(beat):
        beat[j:j + len(hat)] += hat
    k += 1
bass_notes = [55, 55, 65.4, 49]  # A, A, C, G
bass = np.zeros_like(tb)
for bar in range(int(bl / (spb * 4)) + 1):
    f = bass_notes[bar % 4]
    s0 = int(bar * spb * 4 * SR)
    seg_t = t(spb * 4)
    saw = 2 * ((f * seg_t) % 1) - 1
    seg = lp(saw, 400) * (0.5 + 0.5 * np.sin(2 * np.pi * (1 / spb) * seg_t) ** 2) * 0.5
    end = min(len(bass), s0 + len(seg))
    bass[s0:end] += seg[: end - s0]
mix = beat + bass
mix *= np.minimum(1, tb / 0.5) * np.minimum(1, (bl - tb) / 1.5)
save("pulse", reverb(mix, 1.2, 0.18), 0.5)
