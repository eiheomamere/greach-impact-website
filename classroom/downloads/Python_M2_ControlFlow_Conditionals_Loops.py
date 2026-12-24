# ============================================================
# GREACH IMPACT ACADEMY | PYTHON MODULE 2: IF/ELSE, LOOPS & LIST COMPREHENSIONS
# Automatically classify orders and filter high-value sales!
# ============================================================

orders = [8500, 22000, 15000, 48000, 6000, 31000]

print("--- Order Classification ---")
for idx, amt in enumerate(orders, start=1):
    if amt >= 30000:
        tier = "VIP Order"
    elif amt >= 15000:
        tier = "Standard"
    else:
        tier = "Small Ticket"
    print(f"Order #{idx}: NGN {amt:>7,} -> {tier}")

high_value = [x for x in orders if x >= 15000]
print(f"\nHigh-Value Orders ({len(high_value)}): {high_value}")
print(f"High-Value Total : NGN {sum(high_value):,}")
