def review(config):
    checks = {'non_root': config.get('non_root') is True,
              'read_only': config.get('read_only') is True,
              'not_privileged': config.get('privileged') is False,
              'drop_all': config.get('drop_all') is True}
    return [name for name, passed in checks.items() if not passed]
