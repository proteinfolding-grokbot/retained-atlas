#!/usr/bin/env python3
"""
phase_50_1d_retained_register_proof.py

UQCF-GEM Phase 50.1d — Retained Register / Black-Hole-Information Current Proof

Purpose
-------
This is a reproducible proof-of-mechanism harness for the current locked result:

    Near-1/f background memory is produced when scale-distributed leakage
    anomalies from a conserved horizon/current system are passed through
    a retained multi-scale register.

It tests four things:

    1. Closed information-current conservation:
          A + H + B + G = X0

    2. The pruning diff/wobble is stored as current:
          J_in  = active pruning flux into horizon H
          J_out = Page-like leakage current out of horizon H

    3. Direct instantaneous readout of the leakage anomaly is NOT 1/f.

    4. Retained multi-scale register replay converts the same anomaly ensemble
       into near-1/f memory.

This is an internal mathematical mechanism proof, not a physical cosmology proof.

Requires
--------
numpy, pandas, matplotlib

Run
---
python phase_50_1d_retained_register_proof.py

Outputs
-------
phase_50_1d_retained_register_proof.csv
phase_50_1d_retained_register_proof.png
"""

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path


# -----------------------------
# Spectral utility
# -----------------------------
def psd_slope(signal, qlo=5, qhi=55):
    """Return log-log PSD slope over a middle frequency band."""
    sig = np.asarray(signal, dtype=float)
    sig = sig - np.mean(sig)

    if np.std(sig) < 1e-14:
        return np.nan, None, None

    freq = np.fft.rfftfreq(len(sig), d=1.0)[1:]
    power = np.abs(np.fft.rfft(sig)[1:]) ** 2

    lo, hi = np.percentile(freq, [qlo, qhi])
    mask = (freq >= lo) & (freq <= hi) & (power > 0)

    if mask.sum() < 10:
        return np.nan, freq, power

    slope, _ = np.polyfit(np.log10(freq[mask]), np.log10(power[mask]), 1)
    return float(slope), freq, power


# -----------------------------
# Horizon-current generator
# -----------------------------
def generate_leakage_anomalies(
    seed=13,
    a=-0.75,          # write/injection exponent: J_in -> H_i
    q=0.50,           # release/leakage exponent: H_i -> J_out_i
    r=-1.25,          # readout exponent: C_i -> background readout
    gain=0.50,
    N=96,
    updates=4096,
    n_modes=40,
    base_prune=0.00055,
):
    """
    Generate a closed information-current system.

    Conserved positive accounts:
        A = active accessible information
        H = horizon-like dense retained ledger
        B = background ledger
        G = hidden/correlation ledger

    Conservation:
        A + H + B + G = X0

    Current:
        dA = -J_in
        dH = J_in - J_out
        dB + dG = J_out

    Returns:
        anomaly[k, i] = mode-resolved leakage-current diff
                        (J_out_i - expected_i) / X0
    """
    rng = np.random.default_rng(seed)
    eps = 1e-12

    # Genesis active field.
    x = 1.0 + 0.15 * rng.normal(size=N)
    x = np.maximum(x, 0.01)
    X0 = float(x.sum())

    # Retained-order depths and rates.
    taus = np.geomspace(2, 1800, n_modes)
    lambdas = 1.0 / taus

    # Positive conserved accounts.
    H = np.zeros(n_modes)
    B_total = 0.0
    G_total = 0.0

    # Write / release / read kernels.
    inj_w = taus ** a
    inj_w = inj_w / (inj_w.sum() + eps)

    leak_shape = lambdas ** q
    leak_shape = leak_shape / (np.mean(leak_shape) + eps)

    read_w = taus ** r
    read_w = read_w / (np.linalg.norm(read_w) + eps)

    feedback = 0.45
    smooth_floor = 0.00045
    jitter = 0.06

    fast_flux = 0.0
    slow_flux = 0.0
    alpha_fast = 0.20
    alpha_slow = 0.012

    anomalies = np.zeros((updates, n_modes))
    total_log = np.zeros(updates)
    A_log = np.zeros(updates)
    H_log = np.zeros(updates)
    B_log = np.zeros(updates)
    G_log = np.zeros(updates)
    Jin_log = np.zeros(updates)
    Jout_log = np.zeros(updates)

    for k in range(updates):
        A_before = float(x.sum())
        H_before = float(H.sum())

        # Ordered pruning pressure from local roughness.
        neighbor = 0.5 * (np.roll(x, 1) + np.roll(x, -1))
        rough = np.abs(x - neighbor)
        rough_norm = rough / (rough.mean() + eps)

        h_density = H_before / X0
        coherence_suppression = 1.0 / (1.0 + feedback * h_density)

        pulse = max(
            0.05,
            1.0
            + 0.15 * rng.normal()
            + 0.05 * np.tanh(rough_norm.mean() - 1.0),
        )

        prune_fraction = (
            base_prune
            * pulse
            * coherence_suppression
            * (0.50 + 0.50 * rough_norm)
        )
        prune_fraction = np.clip(prune_fraction, 0.0, 0.0045)

        pruned = x * prune_fraction
        J_in = float(pruned.sum())
        x = x - pruned

        # Fast/slow flux register controls leakage imbalance gate.
        fast_flux = (1 - alpha_fast) * fast_flux + alpha_fast * J_in
        slow_flux = (1 - alpha_slow) * slow_flux + alpha_slow * J_in
        hvi_ratio = fast_flux / (slow_flux + eps)

        # Write pruning diff/wobble into horizon modes.
        H += J_in * inj_w

        # Conservative scrambling across horizon modes.
        target_mass = H.sum()
        lap = np.roll(H, 1) + np.roll(H, -1) - 2 * H
        H = H + 0.010 * lap
        H = np.maximum(H, 0.0)
        if H.sum() > eps:
            H *= target_mass / H.sum()

        # Page-like leakage.
        H_total = float(H.sum())
        page = H_total / (H_total + A_before + eps)

        page_gate = 0.15 + 1.40 * page
        imbalance_gate = 1.0 + 0.20 * np.tanh(hvi_ratio - 1.0)

        rates = (
            smooth_floor
            + gain * page_gate * imbalance_gate * leak_shape * np.mean(lambdas)
        )

        # Small multiplicative jitter keeps release from being perfectly deterministic.
        mult = np.exp(jitter * rng.normal(size=n_modes) - 0.5 * jitter * jitter)
        rates = np.clip(rates * mult, 0.0, 0.65)

        leak_modes = np.minimum(H, rates * H)
        J_out = float(leak_modes.sum())
        H = H - leak_modes

        # Route leakage into background and hidden/correlation ledgers.
        if J_out > 0:
            burstiness = np.std(leak_modes) / (np.mean(leak_modes) + eps)
            hidden_frac = 0.25 + 0.16 * np.tanh(0.12 * burstiness)
            hidden_frac = float(np.clip(hidden_frac, 0.22, 0.50))
            dG = J_out * hidden_frac
            dB = J_out - dG

            expected_modes = (J_out + eps) * inj_w
            anomalies[k] = (leak_modes - expected_modes) / (X0 + eps)
        else:
            dG = 0.0
            dB = 0.0
            anomalies[k] = 0.0

        B_total += dB
        G_total += dG

        A = float(x.sum())
        H_total = float(H.sum())
        total = A + H_total + B_total + G_total

        A_log[k] = A / X0
        H_log[k] = H_total / X0
        B_log[k] = B_total / X0
        G_log[k] = G_total / X0
        total_log[k] = total / X0
        Jin_log[k] = J_in / X0
        Jout_log[k] = J_out / X0

    return {
        "anomalies": anomalies,
        "taus": taus,
        "lambdas": lambdas,
        "read_w": read_w,
        "total": total_log,
        "A": A_log,
        "H": H_log,
        "B": B_log,
        "G": G_log,
        "Jin": Jin_log,
        "Jout": Jout_log,
        "X0": X0,
    }


# -----------------------------
# Retained register and direct read
# -----------------------------
def replay_retained_register(anomalies, lambdas, read_w, scale=300.0):
    """
    Retained multi-scale register:

        C_i(k+1) = (1 - λ_i) C_i(k) + sqrt(λ_i) δJ_i(k)
        Y(k)     = Σ_i r_i C_i(k)

    The sqrt(λ_i) term variance-balances log-spaced OU-like modes.
    """
    texture = np.zeros(anomalies.shape[1])
    out = np.zeros(anomalies.shape[0])

    for k in range(anomalies.shape[0]):
        texture = (1.0 - lambdas) * texture + np.sqrt(lambdas) * anomalies[k] * scale
        out[k] = float(np.dot(read_w, texture))

    slope, freq, power = psd_slope(out)
    return out, slope, freq, power


def direct_read(anomalies, read_w):
    """
    Direct instantaneous readout. No retained register.
    This should NOT produce near-1/f if the register is the mechanism.
    """
    out = anomalies @ read_w
    slope, freq, power = psd_slope(out)
    return out, slope, freq, power


# -----------------------------
# Null variants
# -----------------------------
def make_null_variants(anomalies, rng):
    """
    Nulls isolate what matters:
      - row_shuffle: destroys order, preserves full anomaly vectors
      - per_mode_shuffle: preserves per-mode marginals, destroys covariance/order
      - mode_permute_each_step: preserves event sequence, destroys depth assignment
      - sign_randomized: preserves amplitudes, randomizes signs per update
      - gaussian_per_mode: preserves per-mode mean/std only
    """
    A = anomalies
    variants = {}

    variants["original"] = A.copy()
    variants["row_shuffle"] = A[rng.permutation(len(A))].copy()

    B = np.empty_like(A)
    for j in range(A.shape[1]):
        B[:, j] = A[rng.permutation(len(A)), j]
    variants["per_mode_shuffle"] = B

    C = np.empty_like(A)
    for k in range(len(A)):
        C[k] = A[k, rng.permutation(A.shape[1])]
    variants["mode_permute_each_step"] = C

    signs = rng.choice([-1.0, 1.0], size=len(A))
    variants["sign_randomized"] = A * signs[:, None]

    mean = A.mean(axis=0)
    std = A.std(axis=0)
    variants["gaussian_per_mode"] = rng.normal(mean, std, size=A.shape)

    return variants


# -----------------------------
# Full proof
# -----------------------------
def run_proof():
    seeds = [7, 11, 13, 17, 19]
    rows = []
    examples = {}

    for seed in seeds:
        source = generate_leakage_anomalies(seed=seed)
        anomalies = source["anomalies"]
        lambdas = source["lambdas"]
        read_w = source["read_w"]

        rng = np.random.default_rng(seed + 4242)
        variants = make_null_variants(anomalies, rng)

        for variant_name, variant_anomalies in variants.items():
            reg_out, reg_slope, reg_freq, reg_power = replay_retained_register(
                variant_anomalies, lambdas, read_w
            )
            dir_out, dir_slope, dir_freq, dir_power = direct_read(
                variant_anomalies, read_w
            )

            rows.append(
                {
                    "seed": seed,
                    "variant": variant_name,
                    "register_slope": reg_slope,
                    "register_error": abs(reg_slope + 1.0)
                    if np.isfinite(reg_slope)
                    else np.nan,
                    "direct_slope": dir_slope,
                    "direct_error": abs(dir_slope + 1.0)
                    if np.isfinite(dir_slope)
                    else np.nan,
                    "register_std": float(np.std(reg_out)),
                    "direct_std": float(np.std(dir_out)),
                    "max_conservation_error": float(
                        np.max(np.abs(source["total"] - 1.0))
                    ),
                }
            )

            if seed == 13:
                examples[variant_name] = {
                    "reg_out": reg_out,
                    "reg_slope": reg_slope,
                    "reg_freq": reg_freq,
                    "reg_power": reg_power,
                    "dir_out": dir_out,
                    "dir_slope": dir_slope,
                    "dir_freq": dir_freq,
                    "dir_power": dir_power,
                    "source": source,
                }

    results = pd.DataFrame(rows)

    summary = (
        results.groupby("variant")
        .agg(
            n=("seed", "count"),
            register_slope_mean=("register_slope", "mean"),
            register_slope_std=("register_slope", "std"),
            register_error_mean=("register_error", "mean"),
            direct_slope_mean=("direct_slope", "mean"),
            direct_slope_std=("direct_slope", "std"),
            direct_error_mean=("direct_error", "mean"),
            register_std_mean=("register_std", "mean"),
            direct_std_mean=("direct_std", "mean"),
            max_conservation_error=("max_conservation_error", "max"),
        )
        .reset_index()
        .sort_values("register_error_mean")
    )

    original = summary[summary.variant == "original"].iloc[0]
    per_mode = summary[summary.variant == "per_mode_shuffle"].iloc[0]
    gaussian = summary[summary.variant == "gaussian_per_mode"].iloc[0]

    gates = {
        "closed_current_conservation": summary.max_conservation_error.max() < 1e-8,
        "original_register_near_1f": original.register_error_mean < 0.20,
        "direct_read_not_near_1f": original.direct_error_mean > 0.40,
        "register_improves_original": original.register_error_mean
        < 0.50 * original.direct_error_mean,
        "per_mode_shuffle_register_near_1f": per_mode.register_error_mean < 0.20,
        "gaussian_register_near_1f": gaussian.register_error_mean < 0.20,
    }

    print("\nPHASE 50.1d — RETAINED REGISTER PROOF")
    print("=" * 120)
    print(results.to_string(index=False, float_format=lambda x: f"{x: .6f}"))

    print("\nGROUPED RESULT")
    print("=" * 120)
    print(summary.to_string(index=False, float_format=lambda x: f"{x: .6f}"))

    print("\nGATES")
    print("=" * 120)
    for name, passed in gates.items():
        print(f"{name:40s}: {'PASS' if passed else 'FAIL'}")

    print("\nINTERPRETATION")
    print("=" * 120)
    print(
        "Direct readout of leakage anomalies is near-flat, not 1/f.\n"
        "The retained multi-scale register converts the same scale-distributed "
        "leakage anomalies into near-1/f memory.\n"
        "Exact update ordering and cross-mode covariance are not required; "
        "the register acting on a scale-distributed anomaly ensemble is the mechanism."
    )

    verdict = "PASS" if all(gates.values()) else "PARTIAL/FAIL"
    print(f"\nVERDICT: {verdict}")

    # Save CSV.
    csv_path = Path("phase_50_1d_retained_register_proof.csv")
    results.to_csv(csv_path, index=False)

    # Plot.
    fig = plt.figure(figsize=(13, 9))

    ax1 = plt.subplot(2, 2, 1)
    order = summary.variant.tolist()
    ax1.bar(
        order,
        summary.register_slope_mean,
        yerr=summary.register_slope_std,
        capsize=3,
    )
    ax1.axhline(-1.0, linestyle="--", color="k")
    ax1.set_title("Register replay PSD slope")
    ax1.set_ylabel("slope")
    ax1.tick_params(axis="x", rotation=30)
    ax1.grid(True, alpha=0.3)

    ax2 = plt.subplot(2, 2, 2)
    ax2.bar(
        order,
        summary.direct_slope_mean,
        yerr=summary.direct_slope_std,
        capsize=3,
    )
    ax2.axhline(-1.0, linestyle="--", color="k")
    ax2.set_title("Direct read PSD slope: no retained register")
    ax2.set_ylabel("slope")
    ax2.tick_params(axis="x", rotation=30)
    ax2.grid(True, alpha=0.3)

    ax3 = plt.subplot(2, 2, 3)
    for name in ["original", "per_mode_shuffle", "gaussian_per_mode"]:
        ex = examples[name]
        ax3.loglog(
            ex["reg_freq"],
            ex["reg_power"],
            label=f"{name}, register slope={ex['reg_slope']:.2f}",
            lw=0.9,
        )
    ax3.set_title("Register spectra")
    ax3.set_xlabel("frequency")
    ax3.set_ylabel("power")
    ax3.legend(fontsize=8)
    ax3.grid(True, alpha=0.3)

    ax4 = plt.subplot(2, 2, 4)
    for name in ["original", "per_mode_shuffle", "gaussian_per_mode"]:
        ex = examples[name]
        ax4.loglog(
            ex["dir_freq"],
            ex["dir_power"],
            label=f"{name}, direct slope={ex['dir_slope']:.2f}",
            lw=0.9,
        )
    ax4.set_title("Direct spectra without register")
    ax4.set_xlabel("frequency")
    ax4.set_ylabel("power")
    ax4.legend(fontsize=8)
    ax4.grid(True, alpha=0.3)

    plt.tight_layout()
    plot_path = Path("phase_50_1d_retained_register_proof.png")
    plt.savefig(plot_path, dpi=160)

    print(f"\nSaved CSV: {csv_path}")
    print(f"Saved plot: {plot_path}")

    return results, summary, gates


if __name__ == "__main__":
    run_proof()
