def to_fahrenheit(c):
    return c * 9 / 5 + 32

def to_celsius(f):
    return (f - 32) * 5 / 9

print(f'{to_fahrenheit(0):.1f} F')
print(f'{to_fahrenheit(100):.1f} F')
print(f'{to_celsius(98.6):.1f} C')
print(f'{to_celsius(to_fahrenheit(-40)):.1f} C')
