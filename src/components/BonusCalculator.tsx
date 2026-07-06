"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Banknote, Award } from "lucide-react";

type Employee = {
  id: number;
  score: string;
  salary: string;
  bonus: number | null;
  total: number | null;
};

export default function BonusCalculator() {
  const [employees, setEmployees] = useState<Employee[]>(
    Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      score: "",
      salary: "",
      bonus: null,
      total: null,
    }))
  );

  const [summary, setSummary] = useState({ eligible: 0, totalBonus: 0 });
  const [isCalculated, setIsCalculated] = useState(false);

  const handleCalculate = () => {
    let eligibleCount = 0;
    let totalBonusAmt = 0;

    const newEmployees = employees.map(emp => {
      const score = parseFloat(emp.score) || 0;
      const salary = parseFloat(emp.salary) || 0;
      let bonus = 0;

      if (score >= 60) {
        bonus = salary * 0.20;
        eligibleCount++;
        totalBonusAmt += bonus;
      }

      return {
        ...emp,
        bonus,
        total: salary + bonus
      };
    });

    setEmployees(newEmployees);
    setSummary({ eligible: eligibleCount, totalBonus: totalBonusAmt });
    setIsCalculated(true);
  };

  const handleInputChange = (id: number, field: 'score' | 'salary', value: string) => {
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setEmployees(prev => prev.map(emp =>
        emp.id === id ? { ...emp, [field]: value } : emp
      ));
    }
  };

  return (
    <Card className="glass-card shadow-2xl border-none">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
          <Award className="w-8 h-8 text-teal-500" />
          Employee Bonus Calculator
        </CardTitle>
        <CardDescription className="text-lg">Calculate 20% bonus for employees with scores of 60 or higher</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl overflow-hidden border border-border/50 bg-background/50 backdrop-blur-sm mb-8">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-foreground">Employee</TableHead>
                <TableHead className="text-center font-semibold text-foreground">Score</TableHead>
                <TableHead className="text-center font-semibold text-foreground">Salary (฿)</TableHead>
                <TableHead className="text-center font-semibold text-foreground">Bonus (฿)</TableHead>
                <TableHead className="text-center font-semibold text-foreground">Total (฿)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence>
                {employees.map((emp, idx) => (
                  <motion.tr
                    key={emp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group border-b border-border/50 hover:bg-muted/20 transition-colors"
                  >
                    <TableCell className="font-medium text-foreground flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      Person {emp.id}
                    </TableCell>
                    <TableCell className="text-center">
                      <Input
                        type="text"
                        inputMode="decimal"
                        value={emp.score}
                        onChange={(e) => handleInputChange(emp.id, 'score', e.target.value)}
                        className="w-24 mx-auto text-center bg-background/50 border-border/50 focus:border-teal-500 transition-colors h-9"
                        placeholder="0"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Input
                        type="text"
                        inputMode="decimal"
                        value={emp.salary}
                        onChange={(e) => handleInputChange(emp.id, 'salary', e.target.value)}
                        className="w-32 mx-auto text-center bg-background/50 border-border/50 focus:border-teal-500 transition-colors h-9"
                        placeholder="0.00"
                      />
                    </TableCell>
                    <TableCell className="text-center font-mono">
                      {emp.bonus !== null ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={emp.bonus > 0 ? "text-emerald-500 font-bold" : "text-red-500"}
                        >
                          {emp.bonus.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </motion.span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center font-mono">
                      {emp.total !== null ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={emp.bonus && emp.bonus > 0 ? "text-emerald-500 font-bold" : "text-red-500"}
                        >
                          {emp.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </motion.span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </div>

        <AnimatePresence>
          {isCalculated && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
            >
              <div className="glass p-4 rounded-xl flex items-center justify-between border border-teal-200/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 rounded-lg">
                    <Users className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Eligible Employees</p>
                    <p className="text-2xl font-bold">{summary.eligible} <span className="text-sm font-normal text-muted-foreground">people</span></p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-teal-500/10 text-teal-500 border-teal-500/20">{Math.round((summary.eligible / employees.length) * 100)}% Rate</Badge>
              </div>

              <div className="glass p-4 rounded-xl flex items-center justify-between border border-emerald-200/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <Banknote className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Bonus Amount</p>
                    <p className="text-2xl font-bold">฿{summary.totalBonus.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="flex justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleCalculate}
            size="lg"
            className="w-full md:w-auto px-12 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/30 text-lg transition-all duration-300"
          >
            Calculate Bonus
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  );
}
