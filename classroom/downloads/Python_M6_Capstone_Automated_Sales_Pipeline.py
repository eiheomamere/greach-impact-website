# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 6 CAPSTONE PIPELINE
# End-to-End Automated Sales Audit + Executive KPI Report!
# ============================================================
import statistics

raw_rows = [
    {"id": "ORD-01", "region": "Lagos", "rev": 420000, "cost": 239400},
    {"id": "ORD-02", "region": "Abuja", "rev": 310000, "cost": 182900},
    {"id": "ORD-03", "region": "Lagos", "rev": 420000, "cost": 239400},  # Duplicate!
    {"id": "ORD-04", "region": "Enugu", "rev": 240000, "cost": 151200},
    {"id": "ORD-05", "region": "Lagos", "rev": 560000, "cost": 308000},
    {"id": "ORD-06", "region": "Abuja", "rev": 410000, "cost": 229600},
]

# Step 1: Deduplicate by Order ID
seen = set()
clean = []
for row in raw_rows:
    if row["id"] not in seen:
        seen.add(row["id"])
        clean.append(row)

# Step 2: Compute Executive KPIs
total_rev = sum(r["rev"] for r in clean)
total_profit = sum(r["rev"] - r["cost"] for r in clean)
margin = (total_profit / total_rev) * 100
median_order = statistics.median(r["rev"] for r in clean)

print("=== GREACH AUTOMATED EXECUTIVE SALES BRIEF ===")
print(f"Unique Valid Orders : {len(clean)} (Removed {len(raw_rows) - len(clean)} duplicate)")
print(f"Total Revenue       : NGN {total_rev:,}")
print(f"Total Gross Profit  : NGN {total_profit:,} ({margin:.1f}% Margin)")
print(f"Median Order Value  : NGN {median_order:,.0f}")
