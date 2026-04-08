"""Train the crop recommendation model. Run before first use."""
import sys
from pathlib import Path

# Allow dataset from project root or Downloads
sys.path.insert(0, str(Path(__file__).parent))
from crop_model import train_and_save

if __name__ == "__main__":
    train_and_save()
    print("Model saved. Start the service with: uvicorn main:app --reload")
