marks = [40, 75, 90, 55]
passed = 0
for mark in marks:
    if mark >= 85:
        print('Excellent')
    elif mark >= 50:
        print('Pass')
    else:
        print('Fail')
        continue
    passed += 1
print('Passed:', passed)
count = 3
while count > 0:
    print(count)
    count -= 1
