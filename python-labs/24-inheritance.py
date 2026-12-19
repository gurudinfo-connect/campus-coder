class Person:
    def __init__(self, name):
        self.name = name
    def describe(self):
        return self.name

class Student(Person):
    def __init__(self, name, course):
        super().__init__(name)
        self.course = course
    def describe(self):
        return f'{super().describe()} studies {self.course}'

s = Student('Ravi', 'Python')
print(s.describe())
print(isinstance(s, Person))
