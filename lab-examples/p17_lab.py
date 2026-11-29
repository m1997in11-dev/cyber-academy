def inspect_response(status, headers):
    h = {k.lower():v.strip().lower() for k,v in headers.items()}
    return {'status':status,
            'nosniff':h.get('x-content-type-options') == 'nosniff',
            'no_store':'no-store' in [x.strip() for x in h.get('cache-control','').split(',')]}

if __name__ == '__main__':
    print(inspect_response(200, {'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'}))
