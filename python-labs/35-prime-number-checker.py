from math import isqrt

def is_prime(n):
    if n < 2:
        return False
    for divisor in range(2, isqrt(n) + 1):
        if n % divisor == 0:
            return False
    return True

for n in [1, 2, 9, 17, 25]:
    print(n, is_prime(n))
print([n for n in range(2, 21) if is_prime(n)])
