# # ml/train_model.py

# import mysql.connector
# import pandas as pd
# from sklearn.model_selection import train_test_split
# from sklearn.ensemble import RandomForestRegressor
# from sklearn.metrics import mean_absolute_error
# import joblib
# import os

# # DB config - adjust if necessary or use env vars
# DB_CONFIG = {
#     "host": os.getenv("DB_HOST", "localhost"),
#     "user": os.getenv("DB_USER", "root"),
#     "password": os.getenv("DB_PASSWORD", "0082"),
#     "database": os.getenv("DB_NAME", "movie_insights")
# }

# conn = mysql.connector.connect(**DB_CONFIG)
# query = "SELECT title, genre, director, main_cast, budget, runtime, year, rating FROM Movies WHERE rating IS NOT NULL"
# df = pd.read_sql(query, conn)
# conn.close()

# if df.empty:
#     raise SystemExit("No data found in Movies table. Insert sample data first.")

# # Basic preprocessing
# # Keep only main features; replace missing numeric with 0 and categorical with 'Unknown'
# df['budget'] = df['budget'].fillna(0)
# df['runtime'] = df['runtime'].fillna(df['runtime'].median())
# df['year'] = df['year'].fillna(df['year'].median())
# df['genre'] = df['genre'].fillna('Unknown')
# df['director'] = df['director'].fillna('Unknown')
# df['main_cast'] = df['main_cast'].fillna('Unknown')

# # For simplicity, use the whole main_cast string as a categorical variable
# X = df[['genre','director','main_cast','budget','runtime','year']]
# y = df['rating']

# # One-hot encode categorical cols
# X_encoded = pd.get_dummies(X, columns=['genre','director','main_cast'], drop_first=False)

# # Align / sanity check
# print("Feature columns:", len(X_encoded.columns))

# # Train-test split
# X_train, X_test, y_train, y_test = train_test_split(X_encoded, y, test_size=0.2, random_state=42)

# # Model training
# model = RandomForestRegressor(n_estimators=100, random_state=42)
# model.fit(X_train, y_train)

# # Evaluate
# pred = model.predict(X_test)
# mae = mean_absolute_error(y_test, pred)
# print(f"MAE on test set: {mae:.4f}")

# # Save model and columns
# os.makedirs("models", exist_ok=True)
# joblib.dump(model, "models/movie_rating_model.pkl")
# joblib.dump(X_encoded.columns.tolist(), "models/model_columns.pkl")
# print("Saved model to models/movie_rating_model.pkl and columns to models/model_columns.pkl")



# ml/train_model.py

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
import joblib
import os

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SAMPLE_CSV = os.path.join(BASE_DIR, "sample_movies.csv")
MODEL_DIR = os.path.join(BASE_DIR, "models")
MODEL_PATH = os.path.join(MODEL_DIR, "movie_rating_model.pkl")
COLUMNS_PATH = os.path.join(MODEL_DIR, "model_columns.pkl")

# Load the sample dataset
if not os.path.exists(SAMPLE_CSV):
    raise SystemExit(f"{SAMPLE_CSV} not found. Run generate_sample_data.py first.")

df = pd.read_csv(SAMPLE_CSV)

# Basic preprocessing
df['budget'] = df['budget'].fillna(0)
df['runtime'] = df['runtime'].fillna(df['runtime'].median())
df['year'] = df['year'].fillna(df['year'].median())
df['genre'] = df['genre'].fillna('Unknown')
df['director'] = df['director'].fillna('Unknown')
df['main_cast'] = df['main_cast'].fillna('Unknown')

# Features and target
X = df[['genre','director','main_cast','budget','runtime','year']]
y = df['rating']

# One-hot encode categorical variables
X_encoded = pd.get_dummies(X, columns=['genre','director','main_cast'], drop_first=False)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X_encoded, y, test_size=0.2, random_state=42)

# Train Random Forest Regressor
model = RandomForestRegressor(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# Evaluate
pred = model.predict(X_test)
mae = mean_absolute_error(y_test, pred)
print(f"MAE on test set: {mae:.4f}")

# Save model and columns
os.makedirs(MODEL_DIR, exist_ok=True)
joblib.dump(model, MODEL_PATH)
joblib.dump(X_encoded.columns.tolist(), COLUMNS_PATH)

print(f"Model saved to {MODEL_PATH}")
print(f"Column list saved to {COLUMNS_PATH}")
