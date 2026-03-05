import pandas as pd

# Load past data
df = pd.read_csv("data/sales_data.csv")

# Convert date
df["date"] = pd.to_datetime(df["date"])

# Extract year
df["year"] = df["date"].dt.year

# Calculate sales amount
df["sales_amount"] = df["price"] * df["quantity_sold"]

# Aggregate yearly sales
yearly_sales = (
    df.groupby("year")["sales_amount"]
    .sum()
    .reset_index()
)

# Save yearly data
yearly_sales.to_csv("yearly_sales.csv", index=False)

print("✅ yearly_sales.csv created")
print(yearly_sales)
