import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
import os

class SentimentMLModel:
    def __init__(self, dataset_path='sample_dataset.csv'):
        self.model = make_pipeline(TfidfVectorizer(), MultinomialNB())
        self.is_trained = False
        self.classes_ = []
        
        # Train immediately on initialization if dataset exists
        self.train_on_startup(dataset_path)

    def train_on_startup(self, path):
        if not os.path.exists(path):
            parent_path = os.path.join('..', path)
            if os.path.exists(parent_path):
                path = parent_path
                
        if os.path.exists(path):
            try:
                df = pd.read_csv(path)
                self.model.fit(df['text'], df['label'])
                self.classes_ = self.model.classes_
                self.is_trained = True
                print(f"ML Model trained successfully on {len(df)} samples.")
            except Exception as e:
                print(f"Failed to train ML Model: {e}")
        else:
            print(f"Warning: Dataset not found at {path}. ML Model is untrained.")

    def predict(self, text: str) -> dict:
        if not self.is_trained:
            return {"sentiment": "neutral", "confidence": 0.50}

        try:
            probs = self.model.predict_proba([text])[0]
            max_prob_idx = probs.argmax()
            confidence = probs[max_prob_idx]
            sentiment = self.classes_[max_prob_idx]
            
            return {
                "sentiment": sentiment.lower(),
                "confidence": round(float(confidence), 2)
            }
        except Exception as e:
            print(f"ML Model Prediction Error: {e}")
            return {"sentiment": "neutral", "confidence": 0.50, "error": str(e)}

# Singleton instance for application runtime
ml_model_instance = SentimentMLModel()
