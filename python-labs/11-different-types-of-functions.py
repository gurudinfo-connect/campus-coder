def total(*marks):
    return sum(marks)

def factorial(n):
    if n < 0:
        raise ValueError('Use a nonnegative integer')
    return 1 if n <= 1 else n * factorial(n - 1)

print(total(10, 20, 30))
print(factorial(5))
print(sorted(['SQL', 'Python'], key=lambda s: len(s)))
