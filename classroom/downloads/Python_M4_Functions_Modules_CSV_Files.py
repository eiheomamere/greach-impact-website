# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 4: FUNCTIONS, STATISTICS & ERROR HANDLING
# Reusable profit calculator with try/except data cleaning!
# ============================================================
import statistics

def safe_float(raw_value, fallback=0.0):
    try:
        cleaned = str(raw_value).replace(",", "").replace("NGN", "").strip()
        return float(cleaned)
    except ValueError:
        return fallback

raw_prices = ["15,000", "22000", "INVALID", "NGN 31000", "18500"]
clean_prices = [safe_float(x) for x in raw_prices if safe_float(x) > 0]

print("Cleaned Orders :", clean_prices)
print(f"Mean Order     : NGN {statistics.mean(clean_prices):,.2f}")
print(f"Median Order   : NGN {statistics.median(clean_prices):,.2f}")
