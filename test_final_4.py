import unittest
from FInal_4 import Bonus

class TestFinal4(unittest.TestCase):
    def test_countBonus(self):
        self.assertEqual(Bonus.countBonus([60, 70, 80]), 3)
        self.assertEqual(Bonus.countBonus([59, 50, 40]), 0)
        self.assertEqual(Bonus.countBonus([60, 59, 100, 0]), 2)
        self.assertEqual(Bonus.countBonus([]), 0)

    def test_calBonus(self):
        # Base salary cases
        salaries = [10000, 20000, 30000]
        # Only index 0 gets bonus, total = 10000 * 0.2 = 2000
        self.assertEqual(Bonus.calBonus([60, 50, 40], salaries), 2000)

        # All get bonus, total = (10000 + 20000 + 30000) * 0.2 = 60000 * 0.2 = 12000
        self.assertEqual(Bonus.calBonus([60, 70, 80], salaries), 12000)

        # None get bonus, total = 0
        self.assertEqual(Bonus.calBonus([59, 50, 40], salaries), 0)

if __name__ == "__main__":
    unittest.main()
