from ipaddress import ip_address

def review(snapshot, approved_destinations):
    leads = []
    for row in snapshot:
        try:
            destination = str(ip_address(row['destination']))
            pid = row['pid']
            if type(pid) is not int or pid <= 0:
                continue
        except (KeyError, ValueError, TypeError):
            continue
        if destination not in approved_destinations:
            leads.append({'pid': pid, 'destination': destination})
    return leads
