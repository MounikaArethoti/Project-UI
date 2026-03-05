import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression

# ----------------------------
# Load yearly data
# ----------------------------
df = pd.read_csv("yearly_sales.csv")

# X = year, y = sales
X = df[["year"]]
y = df["sales_amount"]

# ----------------------------
# Train Linear Regression
# ----------------------------
model = LinearRegression()
model.fit(X, y)

print("✅ Model trained successfully")

# ----------------------------
# Predict next 5 years
# ----------------------------
last_year = df["year"].max()
future_years = np.array(
    [last_year + i for i in range(1, 6)]
).reshape(-1, 1)

future_predictions = model.predict(future_years)

# ----------------------------
# Create prediction DataFrame
# ----------------------------
forecast_df = pd.DataFrame({
    "year": future_years.flatten(),
    "predicted_sales": future_predictions.astype(int)
})

# Save predictions
forecast_df.to_csv("future_sales_prediction.csv", index=False)

print("\n📈 Future 5-Year Sales Prediction:")
print(forecast_df)
print("\n✅ future_sales_prediction.csv created")
