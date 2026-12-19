marks = [72, 40, 85]
marks.append(90)
marks[1] = 50
print(marks[:2])
print(sorted(marks, reverse=True))
print([m for m in marks if m >= 75])
copy = marks.copy()
copy.pop()
print(len(marks), len(copy))
