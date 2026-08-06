import pandas as pd
import joblib

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# Load dataset
df = pd.read_csv("dataset/products.csv")

# Input and Output
X = df["product_name"]
y = df["category"]

# Convert text to vectors
vectorizer = TfidfVectorizer()
X_vector = vectorizer.fit_transform(X)

# Train model
model = LogisticRegression()
model.fit(X_vector, y)

# Save model and vectorizer
joblib.dump(model, "models/category_model.pkl")
joblib.dump(vectorizer, "models/vectorizer.pkl")

print("Model Trained Successfully!")