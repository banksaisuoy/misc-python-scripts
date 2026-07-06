import unittest
from FInal_1 import get_grade

class TestFinal1(unittest.TestCase):
    def test_get_grade(self):
        self.assertEqual(get_grade(85), "A")
        self.assertEqual(get_grade(80), "A")
        self.assertEqual(get_grade(79.9), "B+")
        self.assertEqual(get_grade(75), "B+")
        self.assertEqual(get_grade(74.9), "B")
        self.assertEqual(get_grade(70), "B")
        self.assertEqual(get_grade(69.9), "C+")
        self.assertEqual(get_grade(65), "C+")
        self.assertEqual(get_grade(64.9), "C")
        self.assertEqual(get_grade(60), "C")
        self.assertEqual(get_grade(59.9), "D+")
        self.assertEqual(get_grade(55), "D+")
        self.assertEqual(get_grade(54.9), "D")
        self.assertEqual(get_grade(50), "D")
        self.assertEqual(get_grade(49.9), "F")
        self.assertEqual(get_grade(0), "F")
        self.assertEqual(get_grade(-10), "F")

if __name__ == "__main__":
    unittest.main()
