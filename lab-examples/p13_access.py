def allowed(user, resource):
    if user['tenant'] != resource['tenant']:
        return False
    return user['role'] == 'admin' or (user['role'] == 'customer' and user['id'] == resource['owner'])

if __name__ == '__main__':
    booking = dict(tenant=10, owner=1)
    for uid in (1, 2):
        print(uid, allowed(dict(tenant=10, id=uid, role='customer'), booking))
