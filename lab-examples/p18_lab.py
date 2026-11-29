import sqlite3
from contextlib import closing

def lookup(name):
    if not isinstance(name,str) or not 1 <= len(name) <= 100:
        raise ValueError('Invalid name')
    with closing(sqlite3.connect(':memory:')) as db:
        db.execute('CREATE TABLE customers (name TEXT)')
        db.executemany('INSERT INTO customers VALUES (?)', [('Ahmed',), ("O'Brien",)])
        return db.execute('SELECT name FROM customers WHERE name = ?', (name,)).fetchall()

if __name__ == '__main__':
    print(lookup("O'Brien"))
