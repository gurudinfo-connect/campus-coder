class Lessons:
    def __init__(self, total):
        self.current = 0
        self.total = total
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.total:
            raise StopIteration
        self.current += 1
        return self.current

it = Lessons(3)
print(next(it))
print(list(it))
print(next(it, 'Done'))
