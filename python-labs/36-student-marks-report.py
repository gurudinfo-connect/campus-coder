def report(marks):
    if not marks or not all(0 <= m <= 100 for m in marks):
        raise ValueError('Marks must be between 0 and 100')
    average = sum(marks) / len(marks)
    if average >= 90:
        grade = 'A'
    elif average >= 75:
        grade = 'B'
    elif average >= 50:
        grade = 'C'
    else:
        grade = 'Fail'
    return {'average': average, 'grade': grade,
            'highest': max(marks), 'lowest': min(marks)}

result = report([80, 90, 70])
print(f"Average: {result['average']:.2f}")
print(result['grade'], result['highest'], result['lowest'])
