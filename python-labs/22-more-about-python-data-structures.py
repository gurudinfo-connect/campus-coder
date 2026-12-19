from collections import deque
names = ['Anu', 'Ravi', 'Maya']
marks = [80, 90, 60]
records = dict(zip(names, marks))
print(sorted(records.items(), key=lambda p: p[1], reverse=True))
queue = deque(names)
queue.append('Dev')
print(queue.popleft())
stack = ['home', 'courses']
print(stack.pop())
