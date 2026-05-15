import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import pickle
import os

# Mock Training Script for Interview Sentiment Analysis
# In a real scenario, this would use a large dataset of interview transcripts
# mapped to 'confidence_levels' or 'outcome_status'.

def train_sentiment_model():
    print("Initializing Model Training Pipeline...")
    
    # 1. Load Dataset (Mock Data for Demonstration)
    data = {
        "transcript": [
            "I am very confident in my abilities to lead this team.",
            "Um, I guess I could try to do that.",
            "My experience with React and Node.js aligns perfectly with your requirements.",
            "I'm not sure if I know how to handle that situation.",
            "I successfully migrated our legacy system to microservices, improving uptime by 40%."
        ],
        "label": [1, 0, 1, 0, 1] # 1: Confident/Good, 0: Nervous/Poor
    }
    
    df = pd.DataFrame(data)
    
    # 2. Preprocessing & Feature Extraction
    print("Extracting TF-IDF features...")
    vectorizer = TfidfVectorizer(stop_words='english')
    X = vectorizer.fit_transform(df['transcript'])
    y = df['label']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # 3. Model Training
    print("Training Random Forest Classifier...")
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)
    
    # 4. Evaluation
    y_pred = clf.predict(X_test)
    print("Classification Report:")
    # print(classification_report(y_test, y_pred)) # Suppressed for mock data size
    
    # 5. Save the Model and Vectorizer
    model_dir = os.path.join(os.path.dirname(__file__), '../models')
    os.makedirs(model_dir, exist_ok=True)
    
    with open(os.path.join(model_dir, 'sentiment_model.pkl'), 'wb') as f:
        pickle.dump(clf, f)
        
    with open(os.path.join(model_dir, 'vectorizer.pkl'), 'wb') as f:
        pickle.dump(vectorizer, f)
        
    print(f"Model and Vectorizer saved successfully in {model_dir}")

if __name__ == "__main__":
    train_sentiment_model()
