from abc import ABC, abstractmethod

class Assessment(ABC):
    @abstractmethod
    def score(self):
        pass

class Quiz(Assessment):
    def score(self):
        return 8

class Assignment(Assessment):
    def score(self):
        return 15

print([item.score() for item in [Quiz(), Assignment()]])
