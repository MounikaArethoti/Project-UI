from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from datetime import datetime

app = FastAPI(title="AI Sales Vision Backend")

# -------------------- CORS --------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- LOAD DATA --------------------
df = pd.read_csv("data/sales_data.csv")
df["date"] = pd.to_datetime(df["date"])

# Calculate sales, profit, loss
df["sales"] = df["price"] * df["quantity_sold"]
df["profit"] = df["sales"] * 0.20
df["loss"] = df["sales"] * 0.05

BRANCHES = ["Tirupati", "Hyderabad", "Kolkata", "Bangalore"]

current_year = datetime.now().year
MIN_YEAR = current_year - 5


# -------------------- ADMIN LOGIN --------------------
@app.post("/login")
def admin_login(data: dict):
    if data["username"] == "Admin" and data["password"] == "Admin@00":
        return {"success": True}
    return {"success": False}


# -------------------- DASHBOARD OVERVIEW --------------------
@app.get("/dashboard/overview")
def dashboard_overview(year: int | None = None):
    temp = df.copy()

    if year:
        if year < MIN_YEAR:
            return {"error": "Only last 5 years allowed"}
        temp = temp[temp["date"].dt.year == year]

    return {
        "total_sales": float(temp["sales"].sum()),
        "total_profit": float(temp["profit"].sum()),
        "total_loss": float(temp["loss"].sum()),
        "best_branch": temp.groupby("branch")["sales"].sum().idxmax()
    }


# -------------------- DAY WISE SALES --------------------
@app.get("/sales/daywise")
def daywise_sales(branch: str | None = None):
    temp = df.copy()

    if branch:
        temp = temp[temp["branch"] == branch]

    result = temp.groupby("date")["sales"].sum().reset_index()
    return result.to_dict(orient="records")


# -------------------- PRODUCT WISE SALES --------------------
@app.get("/sales/productwise")
def productwise_sales(year: int | None = None):
    temp = df.copy()

    if year:
        temp = temp[temp["date"].dt.year == year]

    result = temp.groupby("product_name")["sales"].sum().reset_index()
    return result.to_dict(orient="records")


# -------------------- BRANCH DEMAND --------------------
@app.get("/sales/branch")
def branch_demand(year: int | None = None):
    temp = df.copy()

    if year:
        temp = temp[temp["date"].dt.year == year]

    result = temp.groupby("branch")["sales"].sum().reset_index()
    return result.to_dict(orient="records")


# -------------------- PROFIT & LOSS --------------------
@app.get("/profit-loss")
def profit_loss(year: int | None = None):
    temp = df.copy()

    if year:
        temp = temp[temp["date"].dt.year == year]

    result = temp.groupby("date")[["profit", "loss"]].sum().reset_index()
    return result.to_dict(orient="records")


# -------------------- ALERTS --------------------
@app.get("/alerts")
def alerts():
    alerts = []

    if (df["quantity_sold"] < 5).any():
        alerts.append("Low quantity sold for some products")

    if (df["loss"] > df["profit"]).any():
        alerts.append("High loss detected")

    return {"alerts": alerts}
