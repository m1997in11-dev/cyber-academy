import sqlite3

class BookingLab:
    def __init__(self):
        self.db = sqlite3.connect(':memory:')
        self.db.execute('CREATE TABLE bookings (id INTEGER PRIMARY KEY, owner TEXT, total INTEGER, paid INTEGER DEFAULT 0)')
    def book(self, owner, quantity):
        if not isinstance(owner, str) or not owner or type(quantity) is not int or not 1 <= quantity <= 4:
            return None
        with self.db:
            return self.db.execute('INSERT INTO bookings(owner,total) VALUES (?,?)', (owner, 25000 * quantity)).lastrowid
    def read(self, owner, booking):
        return self.db.execute('SELECT total,paid FROM bookings WHERE id=? AND owner=?', (booking, owner)).fetchone()
    def pay(self, role, mfa, booking):
        if role != 'admin' or mfa is not True:
            return False
        with self.db:
            return self.db.execute('UPDATE bookings SET paid=1 WHERE id=? AND paid=0', (booking,)).rowcount == 1

if __name__ == '__main__':
    lab = BookingLab()
    b = lab.book('customer_a', 2)
    print(lab.read('customer_a', b), lab.read('customer_b', b))
    lab.db.close()
