class Student:
    college = 'CC Learning'

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def passed(self):
        return self.marks >= 50

    def __str__(self):
        return f'{self.name}: {self.marks}'

student = Student('Anu', 85)
print(student)
print(student.passed(), student.college)
