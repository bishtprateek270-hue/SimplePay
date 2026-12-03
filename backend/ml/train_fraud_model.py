"""Training & evaluation pipeline for the SimplePay transaction fraud risk model."""

import argparse
import json
import os
from datetime import datetime, timezone

import joblib
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

DEFAULT_ARTIFACTS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "artifacts")
FEATURE_NAMES = [
    "amount_log",
    "hour_of_day",
    "is_high_risk_hour",
    "is_foreign_currency",
    "is_card_payment",
]


def build_feature_vector(amount: float, currency: str = "USD", payment_method: str = "Credit Card", hour: int = 12) -> list[float]:
    """Extract deterministic model features shared between training and inference."""
    safe_amount = max(float(amount), 0.01)
    safe_hour = int(hour) % 24
    is_high_risk_hour = 1.0 if (safe_hour < 6 or safe_hour >= 23) else 0.0
    is_foreign = 0.0 if str(currency or "USD").strip().upper() == "USD" else 1.0
    method_str = str(payment_method or "").lower()
    is_card = 1.0 if ("card" in method_str or "stripe" in method_str or "visa" in method_str) else 0.0
    return [float(np.log1p(safe_amount)), float(safe_hour), is_high_risk_hour, is_foreign, is_card]


def generate_synthetic_transactions(n_samples: int = 2000, seed: int = 42) -> tuple[np.ndarray, np.ndarray]:
    """Generate a reproducible synthetic payment dataset for fraud risk training."""
    rng = np.random.default_rng(seed)

    amounts = rng.lognormal(mean=4.2, sigma=1.3, size=n_samples)
    hours = rng.integers(0, 24, size=n_samples)
    currencies = rng.choice(["USD", "USD", "USD", "EUR", "GBP", "INR"], size=n_samples)
    methods = rng.choice(["Credit Card", "Stripe", "Mobile Wallet", "QR Code", "Bank Transfer"], size=n_samples)

    features = np.array(
        [
            build_feature_vector(a, c, m, int(h))
            for a, c, m, h in zip(amounts, currencies, methods, hours)
        ],
        dtype=float,
    )

    # Underlying risk log-odds with realistic noise
    logits = (
        0.95 * (features[:, 0] - 4.5)
        + 1.35 * features[:, 2]
        + 0.85 * features[:, 3]
        + 0.35 * features[:, 4]
        - 1.4
        + rng.normal(0.0, 0.55, size=n_samples)
    )
    probs = 1.0 / (1.0 + np.exp(-logits))
    labels = (probs >= 0.5).astype(int)
    return features, labels


def train_and_save(
    n_samples: int = 2000,
    artifacts_dir: str = DEFAULT_ARTIFACTS_DIR,
    min_auc: float = 0.75,
    seed: int = 42,
) -> dict:
    """Train the fraud risk classifier, evaluate it, and persist model + metadata."""
    os.makedirs(artifacts_dir, exist_ok=True)

    X, y = generate_synthetic_transactions(n_samples=n_samples, seed=seed)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=seed, stratify=y
    )

    pipeline = Pipeline(
        [
            ("scaler", StandardScaler()),
            ("clf", LogisticRegression(max_iter=500, random_state=seed)),
        ]
    )
    pipeline.fit(X_train, y_train)

    y_pred = pipeline.predict(X_test)
    y_prob = pipeline.predict_proba(X_test)[:, 1]

    metrics = {
        "accuracy": round(float(accuracy_score(y_test, y_pred)), 4),
        "precision": round(float(precision_score(y_test, y_pred, zero_division=0)), 4),
        "recall": round(float(recall_score(y_test, y_pred, zero_division=0)), 4),
        "f1_score": round(float(f1_score(y_test, y_pred, zero_division=0)), 4),
        "roc_auc": round(float(roc_auc_score(y_test, y_prob)), 4),
    }

    if metrics["roc_auc"] < min_auc:
        raise ValueError(
            f"Model quality gate failed: roc_auc={metrics['roc_auc']} < min_auc={min_auc}"
        )

    trained_at = datetime.now(timezone.utc).isoformat()
    model_version = f"fraud-logreg-{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')}"

    model_path = os.path.join(artifacts_dir, "fraud_model.joblib")
    metadata_path = os.path.join(artifacts_dir, "model_metadata.json")

    joblib.dump(pipeline, model_path)

    metadata = {
        "model_version": model_version,
        "algorithm": "StandardScaler + LogisticRegression",
        "trained_at": trained_at,
        "n_samples": int(n_samples),
        "features": FEATURE_NAMES,
        "flag_threshold": 0.65,
        "metrics": metrics,
        "artifact_path": "fraud_model.joblib",
    }

    with open(metadata_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)

    return metadata


def main():
    parser = argparse.ArgumentParser(description="Train SimplePay fraud risk model")
    parser.add_argument("--n-samples", type=int, default=2000, help="Number of synthetic samples")
    parser.add_argument("--artifacts-dir", type=str, default=DEFAULT_ARTIFACTS_DIR, help="Output directory")
    parser.add_argument("--min-auc", type=float, default=0.75, help="Minimum ROC-AUC quality gate")
    args = parser.parse_args()

    metadata = train_and_save(
        n_samples=args.n_samples,
        artifacts_dir=args.artifacts_dir,
        min_auc=args.min_auc,
    )
    print(json.dumps(metadata, indent=2))


if __name__ == "__main__":
    main()
