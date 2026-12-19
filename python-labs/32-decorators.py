from functools import wraps

def announce(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f'Running {func.__name__}')
        return func(*args, **kwargs)
    return wrapper

@announce
def add(a, b):
    return a + b

print(add(4, 6))
print(add.__name__)
