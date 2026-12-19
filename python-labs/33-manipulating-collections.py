from collections import Counter, defaultdict

courses = ['Python', 'SQL', 'Python', 'CSS']
print(Counter(courses).most_common(1))
groups = defaultdict(list)
for name, course in [('Anu', 'Python'), ('Ravi', 'SQL'),
                     ('Maya', 'Python')]:
    groups[course].append(name)
print(dict(groups))
marks = [72, 95, 45, 80]
print(sorted(m for m in marks if m >= 50))
print(all(m >= 0 for m in marks))
