def access(source, service):
    if source not in ('wan', 'guest', 'management', 'lan'):
        return False
    if service in ('winbox', 'ssh', 'api'):
        return source == 'management'
    return service == 'internet' and source in ('guest', 'lan', 'management')
