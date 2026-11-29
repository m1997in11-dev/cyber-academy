import unittest
from unittest.mock import Mock, MagicMock, patch
from p02_control import Controller

class TestController(unittest.TestCase):
    def setUp(self):
        self.c = Controller()
    def test_scope(self):
        for p in (22, 9006, '9000', True):
            with self.assertRaises(ValueError): self.c.start(p)
    def test_offline(self):
        self.assertEqual(self.c.status(9000), 'OFFLINE')
    def test_start(self):
        with patch('p02_control.subprocess.Popen') as spawn:
            spawn.return_value.poll.return_value = None
            self.c.start(9000)
            self.c.start(9000)
            self.assertEqual(spawn.call_count, 1)
            self.assertFalse(spawn.call_args.kwargs['shell'])
    def test_stop(self):
        child = Mock()
        child.poll.return_value = None
        self.c.children[9000] = child
        self.c.stop(9000)
        child.terminate.assert_called_once()
        self.assertEqual(self.c.status(9000), 'OFFLINE')
    def test_health(self):
        child = Mock(pid=123)
        child.poll.return_value = None
        self.c.children[9000] = child
        self.c.opener = MagicMock()
        response = self.c.opener.open.return_value.__enter__.return_value
        response.read.return_value = b'{"pid":123,"port":9000,"status":"healthy"}'
        self.assertEqual(self.c.status(9000), 'ONLINE')
        response.read.return_value = b'{"pid":456,"port":9000,"status":"healthy"}'
        self.assertEqual(self.c.status(9000), 'STARTING')

if __name__ == '__main__': unittest.main()
