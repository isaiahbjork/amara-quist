# Generates the paper-grain texture (our own, no third-party asset).
# Seamless: every layer is periodic (FFT-filtered noise, fibres wrap around the edges),
# so the 384px tile repeats without visible seams. Mostly transparent dark specks.
import numpy as np
from PIL import Image
rng = np.random.default_rng(47)
N = 384
fx = np.fft.fftfreq(N)[:, None]; fy = np.fft.fftfreq(N)[None, :]
R = np.sqrt(fx ** 2 + fy ** 2)

def periodic(sigma):
    """white noise low-passed in the frequency domain: wraps perfectly at the edges"""
    w = np.fft.fft2(rng.normal(0, 1, (N, N)))
    v = np.real(np.fft.ifft2(w * np.exp(-(R / sigma) ** 2)))
    return (v - v.min()) / (v.max() - v.min())

def blur(a, sigma=0.35):
    return np.real(np.fft.ifft2(np.fft.fft2(a) * np.exp(-(R / sigma) ** 2)))

fine = rng.normal(0, 1, (N, N)); fine = (fine - fine.min()) / (fine.max() - fine.min())
v = 0.7 * fine + 0.27 * periodic(0.08) + 0.03 * periodic(0.02)
# fibres: short horizontal-ish streaks, wrapped at the tile edges
for _ in range(900):
    x, y = rng.integers(0, N, 2); L = rng.integers(6, 26); slope = rng.uniform(-0.25, 0.25)
    for i in range(L):
        v[int(y + i * slope) % N, (x + i) % N] -= 0.16
v = blur(v)
v = (v - v.min()) / (v.max() - v.min())
alpha = np.clip((0.55 - v) * 1.8, 0, 1) * 40
rgba = np.zeros((N, N, 4), 'uint8'); rgba[..., 0] = 60; rgba[..., 1] = 48; rgba[..., 2] = 34; rgba[..., 3] = alpha.astype('uint8')
Image.fromarray(rgba).save('public/images/paper.webp', 'WEBP', quality=40, method=6, alpha_quality=40)
