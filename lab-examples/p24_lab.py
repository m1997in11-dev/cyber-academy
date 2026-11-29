import subprocess
import sys

JOBS = {'health': 'print("healthy")', 'report': 'print("bookings: 15")'}

def run_job(job):
    if not isinstance(job, str) or job not in JOBS:
        return 'denied'
    try:
        result = subprocess.run([sys.executable, '-c', JOBS[job]],
                                shell=False, capture_output=True, text=True,
                                timeout=3, check=True)
        return result.stdout.strip()
    except (subprocess.SubprocessError, OSError):
        return 'failed'

if __name__ == '__main__':
    print(run_job('health'), run_job('unknown'))
