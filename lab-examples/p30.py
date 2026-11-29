from datetime import date

def match(value, indicators, today):
    return [i for i in indicators
            if i['value']==value
            and date.fromisoformat(i['expires'])>=today]
