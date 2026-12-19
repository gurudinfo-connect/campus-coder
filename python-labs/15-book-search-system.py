def search_books(books, query):
    query = query.strip().casefold()
    if not query:
        return []
    matches = []
    for title in books:
        if query in title.casefold():
            matches.append(title)
    return matches

catalog = ['Python Basics', 'SQL', 'Advanced Python']
print(search_books(catalog, ' PYTHON '))
print(search_books(catalog, 'Java'))
