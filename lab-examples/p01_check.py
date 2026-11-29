import shutil
import importlib.util
import json

COMMANDS = ['python','nmap','curl','openssl','ssh','dig','sqlite3','git','bandit','pip-audit']
MODULES = ['flask','requests','scapy','rich']

def check():
    return {**{x: bool(shutil.which(x)) for x in COMMANDS},
            **{x: importlib.util.find_spec(x) is not None for x in MODULES}}

if __name__ == '__main__':
    results = check()
    print(json.dumps(results, indent=2))
    print(f'Ready: {sum(results.values())}/{len(results)}')
