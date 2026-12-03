"""Unit and API integration tests for SimplePay MLOps fraud scoring."""

import os
import sys
import tempfile
import unittest

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from ml.fraud_detector import FraudDetector
from ml.train_fraud_model import train_and_save

try:
    import app as backend_app
except ImportError:
    backend_app = None


class TestMLOpsPipeline(unittest.TestCase):
    def test_training_quality_gate_and_artifacts(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            metadata = train_and_save(n_samples=600, artifacts_dir=tmpdir, min_auc=0.80)
            self.assertGreaterEqual(metadata["metrics"]["roc_auc"], 0.80)
            self.assertTrue(os.path.exists(os.path.join(tmpdir, "fraud_model.joblib")))
            self.assertTrue(os.path.exists(os.path.join(tmpdir, "model_metadata.json")))

    def test_detector_scoring_and_telemetry(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            detector = FraudDetector(artifacts_dir=tmpdir)
            low_risk = detector.score_transaction(amount=18.50, currency="USD", payment_method="Mobile Wallet", hour=14)
            high_risk = detector.score_transaction(amount=9500.00, currency="EUR", payment_method="Credit Card", hour=2)

            self.assertGreater(high_risk["risk_score"], low_risk["risk_score"])
            self.assertIn(low_risk["risk_level"], {"LOW", "MEDIUM", "HIGH"})
            self.assertIn(high_risk["risk_level"], {"LOW", "MEDIUM", "HIGH"})

            status = detector.get_status()
            self.assertEqual(status["status"], "ready")
            self.assertEqual(status["telemetry"]["total_predictions"], 2)

    @unittest.skipIf(backend_app is None, "Backend app dependencies not installed in host Python")
    def test_flask_mlops_endpoints(self):
        client = backend_app.app.test_client()

        health_res = client.get("/api/ml/health")
        self.assertEqual(health_res.status_code, 200)
        self.assertEqual(health_res.get_json()["status"], "ready")

        pred_res = client.post(
            "/api/ml/predict",
            json={"amount": 2500.0, "currency": "GBP", "payment_method": "Credit Card", "hour": 3},
        )
        self.assertEqual(pred_res.status_code, 200)
        prediction = pred_res.get_json()["prediction"]
        self.assertIn("risk_score", prediction)
        self.assertIn("risk_level", prediction)

        retrain_res = client.post("/api/ml/retrain", json={"n_samples": 500})
        self.assertEqual(retrain_res.status_code, 200)
        self.assertIn("model_metadata", retrain_res.get_json())


if __name__ == "__main__":
    unittest.main()
