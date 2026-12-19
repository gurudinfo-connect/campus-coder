def calculate(a, b, op):
    if op == '+': return a + b
    if op == '-': return a - b
    if op == '*': return a * b
    if op == '/':
        if b == 0: raise ValueError('Cannot divide by zero')
        return a / b
    raise ValueError('Unknown operator')

for x, y, op in [(12, 4, '+'), (12, 4, '/'), (1, 0, '/')]:
    try:
        print(calculate(x, y, op))
    except ValueError as error:
        print(error)
