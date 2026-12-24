# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 5: GROUPBY & TABULAR ANALYTICS
# Works both in pure Python (Pyodide) and with Pandas on your laptop!
# ============================================================
import statistics

dataset = [
    {"region": "Lagos", "channel": "Direct",  "revenue": 420000, "cost": 240000},
    {"region": "Lagos", "channel": "Online",  "revenue": 275000, "cost": 165000},
    {"region": "Abuja", "channel": "Direct",  "revenue": 355000, "cost": 210000},
    {"region": "Enugu", "channel": "Online",  "revenue": 225000, "cost": 145000},
    {"region": "Abuja", "channel": "Partner", "revenue": 295000, "cost": 180000},
]

summary = {}
for r in dataset:
    reg = r["region"]
    summary.setdefault(reg, {"rev": 0, "cost": 0, "orders": 0})
    summary[reg]["rev"] += r["revenue"]
    summary[reg]["cost"] += r["cost"]
    summary[reg]["orders"] += 1

print(f"{'Region':<8} | {'Orders':>6} | {'Revenue (NGN)':>14} | {'Margin %':>8}")
print("-" * 46)
for reg, s in sorted(summary.items(), key=lambda kv: kv[1]["rev"], reverse=True):
    margin = ((s["rev"] - s["cost"]) / s["rev"]) * 100
    print(f"{reg:<8} | {s['orders']:>6} | {s['rev']:>14,} | {margin:>7.1f}%")
