import unittest
from unittest.mock import patch, MagicMock
import json
import socket
from p08_scanner import scan
from p07_recon import collect
from p10_report import summarize, BASE

class Tests(unittest.TestCase):
    def test_denied(self):
        self.assertEqual(scan(22), 'denied')
    @patch('p08_scanner.socket.create_connection')
    def test_open(self, connect):
        self.assertEqual(scan(9000), 'open')
    @patch('p08_scanner.socket.create_connection', side_effect=ConnectionRefusedError)
    def test_closed(self, connect):
        self.assertEqual(scan(9000), 'closed')
    @patch('p08_scanner.socket.create_connection', side_effect=TimeoutError)
    def test_timeout(self, connect):
        self.assertEqual(scan(9000), 'no_response')
    def test_recon_denied(self):
        session = MagicMock()
        self.assertEqual(collect(session, 22)['status'], 'denied')
        session.get.assert_not_called()
    def test_recon_headers(self):
        session = MagicMock()
        response = session.get.return_value.__enter__.return_value
        response.status_code = 200
        response.headers = {'Server': 'Training', 'Cache-Control': 'no-store'}
        result = collect(session, 9006, '/health')
        self.assertEqual(result['headers']['Cache-Control'], 'no-store')
        self.assertEqual(result['status'], 200)
    def test_report(self):
        result = summarize(json.loads((BASE / 'p10_findings.json').read_text()))
        self.assertEqual(result['total_findings'], 4)
        self.assertEqual(result['severity'], {'HIGH':2,'MEDIUM':1,'LOW':1})
        self.assertEqual(result['status'], {'OPEN':4})

if __name__ == '__main__':
    unittest.main()
