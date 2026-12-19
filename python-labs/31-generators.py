def passing_scores(scores):
    for mark in scores:
        if mark >= 50:
            yield mark

result = passing_scores([40, 75, 90, 30, 60])
print(next(result))
print(list(result))
print(list(result))
squares = (n*n for n in range(4))
print(sum(squares))
