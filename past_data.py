import pandas as pd
import random
from datetime import datetime, timedelta

# ----------------------------
# Load product master
# ----------------------------
products = pd.read_csv("product_master.csv")

# ----------------------------
# Branches
# ----------------------------
branches = ["Bangalore", "Tirupati", "Hyderabad", "Kolkata"]

# ----------------------------
# Date range: 5 years
# ----------------------------
start_date = datetime(2020, 1, 1)
end_date = datetime(2024, 12, 31)

rows = []

current_date = start_date
while current_date <= end_date:
    for branch in branches:
        for _, p in products.iterrows():
            quantity = random.randint(0, 20)  # includes 0 sales

            rows.append([
                current_date.strftime("%Y-%m-%d"),
                branch,
                p["product_id"],
                p["category"],
                p["product_name"],
                p["version"],
                p["price"],
                quantity
            ])
    current_date += timedelta(days=1)

# ----------------------------
# Create final DataFrame
# ----------------------------
df = pd.DataFrame(rows, columns=[
    "date",
    "branch",
    "product_id",
    "category",
    "product_name",
    "version",
    "price",
    "quantity_sold"
])

# ----------------------------
# Save ONE FINAL CSV
# ----------------------------
df.to_csv("sales_data.csv", index=False)

print("✅ sales_data.csv created successfully")
print("Total rows:", len(df))
print("Date range:", df['date'].min(), "to", df['date'].max())
print("Branches:", df['branch'].unique())
