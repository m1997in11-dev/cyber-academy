import unittest
from unittest.mock import patch
import p01_check
from p02_service import create_app

class Tests(unittest.TestCase):
    def test_inventory(self):
        with patch('p01_check.shutil.which', return_value='/demo'), patch('p01_check.importlib.util.find_spec', return_value=True):
            self.assertEqual(sum(p01_check.check().values()), 14)
    def test_missing(self):
        with patch('p01_check.shutil.which', return_value=None), patch('p01_check.importlib.util.find_spec', return_value=None):
            self.assertEqual(sum(p01_check.check().values()), 0)
    def test_health(self):
        for port in range(9000,9006):
            response = create_app(port).test_client().get('/health')
            self.assertEqual(response.status_code,200)
            self.assertEqual(response.json['port'],port)
            self.assertEqual(response.json['status'],'healthy')
    def test_scope(self):
        with self.assertRaises(ValueError):
            create_app(22)
    def test_missing_route(self):
        self.assertEqual(create_app(9000).test_client().get('/missing').status_code,404)

if __name__ == '__main__':
    unittest.main()
