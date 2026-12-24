# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 3: LISTS, DICTS & SETS
# Deduplicate emails and group revenue by city using pure Python!
# ============================================================

emails = ["amaka@greach.ng", "chidi@greach.ng", "amaka@greach.ng", "fatima@greach.ng"]
unique_emails = sorted(set(emails))
print(f"Unique Contacts ({len(unique_emails)}):", unique_emails)

sales_records = [
    {"city": "Lagos", "revenue": 420000},
    {"city": "Abuja", "revenue": 285000},
    {"city": "Lagos", "revenue": 310000},
    {"city": "Enugu", "revenue": 195000},
    {"city": "Abuja", "revenue": 175000},
]

city_totals = {}
for row in sales_records:
    c = row["city"]
    city_totals[c] = city_totals.get(c, 0) + row["revenue"]

print("\n--- Revenue by City ---")
for city, rev in sorted(city_totals.items(), key=lambda kv: kv[1], reverse=True):
    print(f"{city:<8} | NGN {rev:>9,}")
