# ml/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os

MODEL_PATH = os.path.join("models", "movie_rating_model.pkl")
COLUMNS_PATH = os.path.join("models", "model_columns.pkl")

if not os.path.exists(MODEL_PATH) or not os.path.exists(COLUMNS_PATH):
    raise SystemExit("Model files not found. Run train_model.py first to create models/")

model = joblib.load(MODEL_PATH)
model_columns = joblib.load(COLUMNS_PATH)  # list of column names

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json or {}
    # Create single-row dataframe
    df = pd.DataFrame([{
        'genre': data.get('genre', 'Unknown'),
        'director': data.get('director', 'Unknown'),
        'main_cast': data.get('main_cast', 'Unknown'),
        'budget': float(data.get('budget') or 0),
        'runtime': int(data.get('runtime') or 0),
        'year': int(data.get('year') or 0)
    }])

    # One-hot encode the same way as training
    df_encoded = pd.get_dummies(df, columns=['genre','director','main_cast'], drop_first=False)

    # Add missing columns with 0, and ensure order
    for col in model_columns:
        if col not in df_encoded.columns:
            df_encoded[col] = 0

    df_encoded = df_encoded[model_columns]

    # Predict
    pred = model.predict(df_encoded)[0]
    return jsonify({"predicted_rating": round(float(pred), 2)})

if __name__ == "__main__":
    app.run(port=5001, debug=False)
