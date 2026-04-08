"""
Crop recommendation model trained on SmartCrop-Dataset.
Predicts best suitable crop from N, P, K, temperature, humidity, pH, rainfall.
"""
import os
import joblib
import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, classification_report

def _default_dataset_path():
    base = Path(__file__).parent
    candidates = [
        base.parent / "config" / "SmartCrop-Dataset.csv",
        base / "SmartCrop-Dataset.csv",
        Path.home() / "Downloads" / "SmartCrop-Dataset.csv",
    ]
    for p in candidates:
        if p.exists():
            return str(p)
    return str(candidates[0])  # fallback for error message


DATASET_PATH = os.environ.get("CROP_DATASET_PATH", _default_dataset_path())
MODEL_PATH = Path(__file__).parent / "model" / "crop_model.joblib"
ENCODER_PATH = Path(__file__).parent / "model" / "label_encoder.joblib"

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
TARGET = "label"


def load_dataset(path: str | None = None) -> pd.DataFrame:
    """Load dataset from CSV. Tries multiple paths if default fails."""
    paths = [
        path or DATASET_PATH,
        Path(__file__).parent.parent / "config" / "SmartCrop-Dataset.csv",
        Path(__file__).parent / "SmartCrop-Dataset.csv",
        Path.home() / "Downloads" / "SmartCrop-Dataset.csv",
    ]
    for p in paths:
        p = Path(p)
        if p.exists():
            df = pd.read_csv(p)
            if set(FEATURES + [TARGET]).issubset(df.columns):
                return df
    raise FileNotFoundError(
        f"Dataset not found. Tried: {paths}. "
        "Set CROP_DATASET_PATH or place SmartCrop-Dataset.csv in config/"
    )


def train_and_save():
    """Train RandomForest on dataset and save model + encoder."""
    df = load_dataset()
    X = df[FEATURES]
    y = df[TARGET]

    le = LabelEncoder()
    y_encoded = le.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded
    )

    model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=15)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    print(f"Accuracy: {accuracy_score(y_test, y_pred):.2%}")
    print(classification_report(y_test, y_pred, target_names=le.classes_))

    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    joblib.dump(le, ENCODER_PATH)
    return model, le


def load_model():
    """Load trained model and label encoder."""
    if not MODEL_PATH.exists() or not ENCODER_PATH.exists():
        train_and_save()
    model = joblib.load(MODEL_PATH)
    le = joblib.load(ENCODER_PATH)
    return model, le


def predict(N: float, P: float, K: float, temperature: float, humidity: float, ph: float, rainfall: float) -> str:
    """Predict best crop for given soil/weather conditions."""
    model, le = load_model()
    X = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
    pred_encoded = model.predict(X)[0]
    return le.inverse_transform([pred_encoded])[0]


def predict_top_k(N: float, P: float, K: float, temperature: float, humidity: float, ph: float, rainfall: float, k: int = 3) -> list[dict]:
    """Return top-k crop recommendations with probabilities."""
    model, le = load_model()
    X = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
    probs = model.predict_proba(X)[0]
    classes = le.classes_
    indices = np.argsort(probs)[::-1][:k]
    return [
        {"crop": classes[i], "confidence": float(probs[i])}
        for i in indices
    ]
