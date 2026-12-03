"""Real-time fraud risk inference and telemetry service for SimplePay."""

import json
import os
import threading
import time
from datetime import datetime, timezone

import joblib
import numpy as np

from ml.train_fraud_model import DEFAULT_ARTIFACTS_DIR, build_feature_vector, train_and_save


class FraudDetector:
    """Thread-safe wrapper around the serialized fraud model with live monitoring."""

    def __init__(self, artifacts_dir: str = DEFAULT_ARTIFACTS_DIR):
        self.artifacts_dir = artifacts_dir
        self._lock = threading.Lock()
        self.model = None
        self.metadata = {}
        self._telemetry = {
            "total_predictions": 0,
            "flagged_count": 0,
            "total_latency_ms": 0.0,
            "risk_distribution": {"LOW": 0, "MEDIUM": 0, "HIGH": 0},
            "last_prediction_at": None,
        }
        self._load_or_train()

    def _model_path(self) -> str:
        return os.path.join(self.artifacts_dir, "fraud_model.joblib")

    def _metadata_path(self) -> str:
        return os.path.join(self.artifacts_dir, "model_metadata.json")

    def _load_or_train(self) -> None:
        model_path = self._model_path()
        metadata_path = self._metadata_path()

        if not (os.path.exists(model_path) and os.path.exists(metadata_path)):
            self.metadata = train_and_save(artifacts_dir=self.artifacts_dir)

        self.model = joblib.load(model_path)
        with open(metadata_path, "r", encoding="utf-8") as f:
            self.metadata = json.load(f)

    def score_transaction(
        self,
        amount: float,
        currency: str = "USD",
        payment_method: str = "Credit Card",
        hour: int | None = None,
    ) -> dict:
        """Score a payment transaction and record inference telemetry."""
        start = time.perf_counter()
        if hour is None:
            hour = datetime.now(timezone.utc).hour

        vec = build_feature_vector(amount, currency, payment_method, hour)
        X = np.array([vec], dtype=float)

        with self._lock:
            prob = float(self.model.predict_proba(X)[0][1])
            threshold = float(self.metadata.get("flag_threshold", 0.65))
            model_version = self.metadata.get("model_version", "unknown")

            risk_score = round(prob * 100.0, 2)
            if prob >= threshold:
                risk_level = "HIGH"
            elif prob >= 0.35:
                risk_level = "MEDIUM"
            else:
                risk_level = "LOW"

            is_flagged = prob >= threshold
            latency_ms = round((time.perf_counter() - start) * 1000.0, 3)

            self._telemetry["total_predictions"] += 1
            if is_flagged:
                self._telemetry["flagged_count"] += 1
            self._telemetry["total_latency_ms"] += latency_ms
            self._telemetry["risk_distribution"][risk_level] += 1
            self._telemetry["last_prediction_at"] = datetime.now(timezone.utc).isoformat()

        return {
            "risk_score": risk_score,
            "risk_level": risk_level,
            "is_flagged": is_flagged,
            "model_version": model_version,
            "latency_ms": latency_ms,
        }

    def retrain(self, n_samples: int = 2000) -> dict:
        """Retrain the model, persist updated artifacts, and hot-reload in memory."""
        with self._lock:
            metadata = train_and_save(n_samples=n_samples, artifacts_dir=self.artifacts_dir)
            self.model = joblib.load(self._model_path())
            self.metadata = metadata
            return metadata

    def get_status(self) -> dict:
        """Return model registry metadata and live inference monitoring metrics."""
        with self._lock:
            total = self._telemetry["total_predictions"]
            avg_latency = round(self._telemetry["total_latency_ms"] / total, 3) if total > 0 else 0.0
            flagged_rate = round((self._telemetry["flagged_count"] / total) * 100.0, 2) if total > 0 else 0.0
            return {
                "status": "ready" if self.model is not None else "unavailable",
                "model_metadata": self.metadata,
                "telemetry": {
                    "total_predictions": total,
                    "flagged_count": self._telemetry["flagged_count"],
                    "flagged_rate_pct": flagged_rate,
                    "avg_latency_ms": avg_latency,
                    "risk_distribution": dict(self._telemetry["risk_distribution"]),
                    "last_prediction_at": self._telemetry["last_prediction_at"],
                },
            }


_detector_instance: FraudDetector | None = None
_init_lock = threading.Lock()


def get_fraud_detector() -> FraudDetector:
    """Return a singleton FraudDetector instance."""
    global _detector_instance
    if _detector_instance is None:
        with _init_lock:
            if _detector_instance is None:
                _detector_instance = FraudDetector()
    return _detector_instance
