name = input('Student: ').strip()
try:
    hours = float(input('Study hours: '))
    if hours < 0:
        print('Hours cannot be negative')
    else:
        print(f'{name}: {hours * 60:.0f} minutes')
except ValueError:
    print('Enter a valid number')
