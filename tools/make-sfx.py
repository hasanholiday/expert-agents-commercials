"""Generates the commercial's original sound design into public/sfx/.
Run: python3 tools/make-sfx.py   (needs numpy + scipy)"""
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
import os, subprocess

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'sfx')
rng = np.random.default_rng(7)

def t(sec): return np.arange(int(SR * sec)) / SR

def lp(x, f, order=4): return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, order=4): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)

def reverb(x, sec=2.5, mix=0.35):
    n = int(SR * sec)
    ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n))
    ir = lp(ir, 6000)
    wet = fftconvolve(x, ir)
    wet = np.concatenate([wet, np.zeros(max(0, len(x) + n - len(wet)))])[: len(x) + n]
    dry = np.concatenate([x, np.zeros(n)])
    wet /= np.max(np.abs(wet)) + 1e-9
    return dry * (1 - mix) + wet * mix * np.max(np.abs(dry))

def stereo(x, width=0.0):
    d = int(SR * 0.012 * width)
    l = x
    r = np.concatenate([np.zeros(d), x])[: len(x)] if d else x
    return np.stack([l, r], axis=1)

def save(name, x, peak=0.89):
    if x.ndim == 1: x = stereo(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    wav = os.path.join(OUT, name)
    wavfile.write(wav, SR, (x * 32767).astype(np.int16))
    mp3 = wav[:-4] + '.mp3'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-b:a', '192k', mp3], check=True)
    os.remove(wav)
    print('wrote', os.path.basename(mp3), round(len(x) / SR, 2), 's')

def saw(f, tt):
    return 2 * ((tt * f) % 1) - 1

# 1) Drone pad — dark, cinematic, A minor
def drone(sec=40):
    tt = t(sec)
    x = np.zeros_like(tt)
    for f, a in [(55, 1.0), (82.41, 0.6), (110, 0.5), (130.81, 0.25), (164.81, 0.2)]:
        for det in (-0.25, 0.0, 0.31):
            x += a * saw(f + det, tt + rng.random())
    x = lp(x, 900)
    lfo = 0.65 + 0.35 * np.sin(2 * np.pi * 0.07 * tt)
    air = bp(rng.standard_normal(len(tt)), 2500, 7000) * 0.6
    x = x * lfo + air * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * tt + 1))
    env = np.minimum(1, tt / 3) * np.minimum(1, (sec - tt) / 3)
    x = reverb(x * env, 3.5, 0.4)
    l = x; r = np.roll(x, 900)
    return np.stack([l, r], axis=1)

# 2) Cinematic boom / impact
def boom():
    tt = t(3.2)
    f = 62 * np.exp(-tt * 1.4) + 30
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.6)
    hit = lp(rng.standard_normal(len(tt)), 2500) * np.exp(-tt * 18)
    body = lp(rng.standard_normal(len(tt)), 400) * np.exp(-tt * 4) * 0.6
    x = np.tanh((sub * 1.4 + hit * 0.9 + body) * 1.6)
    return reverb(x, 3.0, 0.3)

# 3) Whoosh
def whoosh(sec=0.9):
    tt = t(sec)
    n = rng.standard_normal(len(tt))
    env = np.sin(np.pi * np.clip(tt / sec, 0, 1)) ** 2
    out = np.zeros_like(tt)
    steps = 40
    seg = len(tt) // steps
    for i in range(steps):
        c = 300 * (12 ** (i / steps))
        s = slice(i * seg, (i + 1) * seg if i < steps - 1 else len(tt))
        out[s] = bp(n, c * 0.6, min(c * 1.6, 20000))[s]
    x = out * env
    return np.stack([x * np.linspace(1, 0.3, len(x)), x * np.linspace(0.3, 1, len(x))], axis=1)

# 4) Riser into the logo
def riser(sec=2.2):
    tt = t(sec)
    f = 120 * (8 ** (tt / sec))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4
    noise = hp(rng.standard_normal(len(tt)), 1500) * 0.6
    env = (tt / sec) ** 2.2
    x = (tone + noise) * env
    x[-int(SR * 0.02):] *= np.linspace(1, 0, int(SR * 0.02))
    return reverb(x, 1.2, 0.25)

# 5) Message chime
def chime():
    tt = t(1.4)
    x = np.zeros_like(tt)
    for i, f in enumerate([1318.5, 1975.5]):
        start = int(i * 0.11 * SR)
        tt2 = tt[: len(tt) - start]
        x[start:] += np.sin(2 * np.pi * f * tt2) * np.exp(-tt2 * 6) * (0.8 if i else 1)
    return reverb(x, 1.5, 0.3)

# 6) Glitch burst
def glitch():
    tt = t(0.5)
    x = np.zeros_like(tt)
    for _ in range(9):
        s = rng.integers(0, len(tt) - 2000)
        l = rng.integers(400, 2200)
        seg = np.sign(np.sin(2 * np.pi * rng.uniform(80, 900) * tt[:l]))
        x[s:s + l] += seg * rng.uniform(0.3, 1)
    x += bp(rng.standard_normal(len(tt)), 2000, 8000) * 0.25 * (rng.random(len(tt)) > 0.6)
    return x * np.exp(-tt * 3)

# 7) Clock tick
def tick():
    tt = t(0.12)
    x = bp(rng.standard_normal(len(tt)), 2500, 6000) * np.exp(-tt * 90)
    x += np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 120) * 0.5
    return x

# 8) UI blip for chips / typing
def blip():
    tt = t(0.25)
    x = np.sin(2 * np.pi * (900 + 600 * tt / 0.25) * tt) * np.exp(-tt * 25)
    return reverb(x, 0.6, 0.2)

save('drone.wav', drone(), 0.55)
save('boom.wav', boom())
save('whoosh.wav', whoosh(), 0.7)
save('riser.wav', riser(), 0.75)
save('chime.wav', chime(), 0.6)
save('glitch.wav', glitch(), 0.5)
save('tick.wav', tick(), 0.5)
save('blip.wav', blip(), 0.45)
