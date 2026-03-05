from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from datetime import datetime

# -------------------------
# APP SETUP
# -------------------------
app = FastAPI(title="Sales Vision AI")

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# LOAD DATASET ONCE
# -------------------------
df = pd.read_csv("data/sales_data.csv")
df["date"] = pd.to_datetime(df["date"])

# Create calculated column
df["sales"] = df["price"] * df["quantity_sold"]

# -------------------------
# HOME
# -------------------------
@app.get("/")
def home():
    return {"message": "AI Sales Vision Backend Running 🚀"}

# -------------------------
# DAILY SALES API
# -------------------------
@app.get("/sales/daywise")
def daily_sales(date: str | None = None):

    temp = df.copy()

    if date:
        temp = temp[temp["date"].dt.strftime("%Y-%m-%d") == date]

    result = temp.groupby("date")["sales"].sum().reset_index()

    return result.to_dict(orient="records")

# -------------------------
# BRANCH DEMAND API
# -------------------------
@app.get("/sales/monthly-branch")
def monthly_branch(year: int):

    temp = df.copy()
    temp = temp[temp["date"].dt.year == year]

    temp["month"] = temp["date"].dt.month_name().str[:3]

    result = (
        temp.groupby(["month", "branch"])["sales"]
        .sum()
        .reset_index()
    )

    return result.to_dict(orient="records")