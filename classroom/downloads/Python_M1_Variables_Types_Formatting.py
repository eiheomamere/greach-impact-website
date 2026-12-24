# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 1: VARIABLES & f-STRINGS
# Run this script in our Pyodide Studio, VS Code, or Google Colab!
# ============================================================

student_name = "  amaka okafor  ".strip().title()
track = "Python for Beginners"
revenue = 250000
cost = 145000
profit = revenue - cost
margin_pct = (profit / revenue) * 100

print(f"Analyst Profile : {student_name}")
print(f"Active Track    : {track}")
print(f"Gross Profit    : NGN {profit:,}")
print(f"Profit Margin   : {margin_pct:.1f}%")
