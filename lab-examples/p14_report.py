import json

def summarize(findings):
    return {'total': len(findings), 'open': sum(f['status'] == 'OPEN' for f in findings), 'verified': sum(f['status'] == 'VERIFIED' for f in findings)}

if __name__ == '__main__':
    findings = [{'id':'LAB-01','status':'OPEN'}, {'id':'LAB-02','status':'VERIFIED'}]
    print(json.dumps(summarize(findings), indent=2))
