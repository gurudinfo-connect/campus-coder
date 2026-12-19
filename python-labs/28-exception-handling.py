def divide(text, divisor):
    try:
        number = int(text)
        result = number / divisor
    except ValueError:
        return 'Invalid integer'
    except ZeroDivisionError:
        return 'Cannot divide by zero'
    else:
        return result

print(divide('12', 3))
print(divide('abc', 3))
print(divide('12', 0))
