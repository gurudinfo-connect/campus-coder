python = {'Anu', 'Ravi', 'Maya'}
sql = {'Ravi', 'Maya', 'Dev'}
print(sorted(python | sql))
print(sorted(python & sql))
print(sorted(python - sql))
python.add('Dev')
python.discard('Unknown')
print('Dev' in python)
