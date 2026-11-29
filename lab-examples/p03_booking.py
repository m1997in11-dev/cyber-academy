"""Local educational booking model; no real payments or network access."""
import sqlite3

class BookingLab:
    def __init__(self):
        self.db = sqlite3.connect(':memory:')
        self.db.row_factory = sqlite3.Row
        self.db.execute('PRAGMA foreign_keys=ON')
        self.db.executescript('''
        CREATE TABLE users(id INTEGER PRIMARY KEY, role TEXT NOT NULL);
        CREATE TABLE flights(id INTEGER PRIMARY KEY, price INTEGER CHECK(price>=0), seats INTEGER CHECK(seats>=0));
        CREATE TABLE bookings(id INTEGER PRIMARY KEY, owner INTEGER REFERENCES users(id), agent INTEGER REFERENCES users(id), flight INTEGER REFERENCES flights(id), quantity INTEGER CHECK(quantity>0), total INTEGER, status TEXT DEFAULT 'pending');
        CREATE TABLE payments(booking INTEGER PRIMARY KEY REFERENCES bookings(id), amount INTEGER);
        INSERT INTO users VALUES(1,'customer'),(2,'customer'),(3,'agent'),(4,'admin');
        INSERT INTO flights VALUES(1,25000,20),(2,32000,15),(3,28000,10),(4,35000,12);
        ''')
    def role(self, user):
        row=self.db.execute('SELECT role FROM users WHERE id=?',(user,)).fetchone()
        return row[0] if row else None
    def book(self,user,flight,quantity):
        if self.role(user)!='customer': raise PermissionError('Customer required')
        if type(quantity) is not int or not 1<=quantity<=4: raise ValueError('Quantity')
        with self.db:
            self.db.execute('BEGIN IMMEDIATE')
            row=self.db.execute('SELECT price,seats FROM flights WHERE id=?',(flight,)).fetchone()
            if not row or row['seats']<quantity: raise ValueError('Unavailable')
            cursor=self.db.execute('INSERT INTO bookings(owner,flight,quantity,total) VALUES(?,?,?,?)',(user,flight,quantity,row['price']*quantity))
            self.db.execute('UPDATE flights SET seats=seats-? WHERE id=?',(quantity,flight))
            return cursor.lastrowid
    def bookings(self,user):
        role=self.role(user)
        if role=='admin': rows=self.db.execute('SELECT * FROM bookings')
        elif role=='agent': rows=self.db.execute('SELECT * FROM bookings WHERE agent=?',(user,))
        elif role=='customer': rows=self.db.execute('SELECT * FROM bookings WHERE owner=?',(user,))
        else: raise PermissionError('Unknown user')
        return [dict(r) for r in rows]
    def pay(self,user,booking):
        if self.role(user)!='admin': raise PermissionError('Admin required')
        with self.db:
            self.db.execute('BEGIN IMMEDIATE')
            row=self.db.execute('SELECT total,status FROM bookings WHERE id=?',(booking,)).fetchone()
            if not row or row['status']!='pending': raise ValueError('Not pending')
            self.db.execute('INSERT INTO payments VALUES(?,?)',(booking,row['total']))
            self.db.execute("UPDATE bookings SET status='paid' WHERE id=?",(booking,))
            return row['total']

if __name__=='__main__':
    lab=BookingLab()
    booking=lab.book(1,1,2)
    print(lab.bookings(1))
    print('Simulated payment:',lab.pay(4,booking))
