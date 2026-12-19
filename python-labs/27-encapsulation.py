class Progress:
    def __init__(self):
        self._percent = 0

    @property
    def percent(self):
        return self._percent

    @percent.setter
    def percent(self, value):
        if not 0 <= value <= 100:
            raise ValueError('Progress must be 0 to 100')
        self._percent = value

p = Progress()
p.percent = 75
print(p.percent)
