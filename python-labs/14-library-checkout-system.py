def checkout(stock, title):
    if stock.get(title, 0) <= 0:
        return 'Unavailable'
    stock[title] -= 1
    return 'Checked out'

def return_book(stock, title):
    if title not in stock:
        return 'Unknown title'
    stock[title] += 1
    return 'Returned'

books = {'Python Basics': 1, 'SQL Basics': 2}
print(checkout(books, 'Python Basics'))
print(checkout(books, 'Python Basics'))
print(return_book(books, 'Python Basics'))
print(books)
