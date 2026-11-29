"""Synthetic Zero Trust policy, not an authentication system."""
def decide(identity, resource):
    if not isinstance(identity, dict) or not isinstance(resource, dict):
        return False
    risk = identity.get('risk')
    return (identity.get('authenticated') is True
            and identity.get('managed_device') is True
            and identity.get('mfa') is True
            and type(risk) is int and 0 <= risk < 70
            and identity.get('tenant') is not None
            and identity.get('tenant') == resource.get('tenant')
            and identity.get('role') in ('admin', 'analyst')
            and resource.get('kind') == 'security_report')

if __name__ == '__main__':
    user = dict(authenticated=True, managed_device=True, mfa=True,
                risk=10, tenant='lab', role='analyst')
    print(decide(user, dict(tenant='lab', kind='security_report')))
