student = {'id': 101, 'name': 'Anu', 'marks': 78}
student['marks'] = 85
student['course'] = 'Python'
print(student.get('email', 'Not supplied'))
for key in ('name', 'marks', 'course'):
    print(key, student[key])
squares = {n: n*n for n in range(1, 4)}
print(squares)
