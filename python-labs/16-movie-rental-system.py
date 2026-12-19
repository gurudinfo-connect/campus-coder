from decimal import Decimal, ROUND_HALF_UP

def rental_cost(days, rate):
    if type(days) is not int or days <= 0 or rate < 0:
        raise ValueError('Invalid rental')
    amount = days * rate
    if days >= 5:
        amount *= Decimal('0.90')
    return amount.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

rate = Decimal('60.00')
print(rental_cost(1, rate))
print(rental_cost(5, rate))
