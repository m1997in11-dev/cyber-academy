def quote(payload):
    prices = {1:25000, 2:32000}
    if not isinstance(payload, dict) or set(payload) != {'flight_id','quantity'}:
        return 400, None
    f, q = payload['flight_id'], payload['quantity']
    if type(f) is not int or type(q) is not int or not 1 <= q <= 4:
        return 400, None
    if f not in prices:
        return 404, None
    return 200, prices[f] * q

if __name__ == '__main__':
    print(quote({'flight_id':1,'quantity':2}))
