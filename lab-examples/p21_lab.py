def can_read(user, booking):
    if not user or user['tenant'] != booking['tenant']:
        return False
    role = user['role']
    if role == 'admin':
        return user.get('mfa') is True
    if role == 'customer':
        return user['id'] == booking['owner']
    if role == 'agent':
        return user['id'] == booking['agent']
    return False

if __name__ == '__main__':
    booking = dict(tenant=10, owner=1, agent=3)
    print(can_read(dict(tenant=10, id=1, role='customer'), booking))
    print(can_read(dict(tenant=10, id=2, role='customer'), booking))
