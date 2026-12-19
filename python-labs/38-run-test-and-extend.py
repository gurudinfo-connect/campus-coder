from dataclasses import dataclass, asdict
from pathlib import Path
import json

@dataclass
class Course:
    title: str
    total: int
    completed: int = 0

    def __post_init__(self):
        if (not self.title.strip() or type(self.total) is not int
                or type(self.completed) is not int
                or not 0 <= self.completed <= self.total
                or self.total <= 0):
            raise ValueError('Invalid course record')

    def complete(self):
        if self.completed < self.total:
            self.completed += 1

    @property
    def percent(self):
        return 100 * self.completed / self.total

def save(courses, path):
    rows = [asdict(course) for course in courses]
    path.write_text(json.dumps(rows, indent=2), encoding='utf-8')

def load(path):
    rows = json.loads(path.read_text(encoding='utf-8'))
    return [Course(**row) for row in rows]

from tempfile import TemporaryDirectory

def main():
    courses = [Course('Python', 24), Course('SQL', 10)]
    courses[0].complete()
    with TemporaryDirectory() as folder:
        path = Path(folder) / 'progress.json'
        save(courses, path)
        restored = load(path)
        for course in restored:
            print(f'{course.title}: {course.completed}/'
                  f'{course.total} ({course.percent:.1f}%)')

if __name__ == '__main__':
    main()
