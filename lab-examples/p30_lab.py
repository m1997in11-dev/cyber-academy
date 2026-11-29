from datetime import date
from ipaddress import ip_address

def match_ip(value, indicators, today):
    try: address=ip_address(value)
    except ValueError: return []
    matches=[]
    for i in indicators:
        try:
            if i['type']=='ip' and ip_address(i['value'])==address and date.fromisoformat(i['expires'])>=today:
                matches.append({'value':str(address),'source':i['source'],'confidence':i['confidence']})
        except (KeyError,ValueError,TypeError): continue
    return matches
