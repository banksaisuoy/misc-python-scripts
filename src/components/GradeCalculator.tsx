"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator } from "lucide-react";

const SUBJECTS = ["INFO212", "INFO363", "INFO262"];
const STUDENT_IDS = ["6715224004", "6715224023", "6715224032", "6715224011", "6715224009"];

type StudentData = {
  [key: string]: {
    grades: string[];
    average: number | null;
    letterGrade: string | null;
  };
};

export default function GradeCalculator() {
  const [data, setData] = useState<StudentData>(
    STUDENT_IDS.reduce((acc, id) => ({
      ...acc,
      [id]: { grades: Array(SUBJECTS.length).fill(""), average: null, letterGrade: null }
    }), {})
  );

  const getGrade = (avg: number) => {
    if (avg >= 80) return { letter: "A", color: "bg-green-500" };
    if (avg >= 75) return { letter: "B+", color: "bg-emerald-500" };
    if (avg >= 70) return { letter: "B", color: "bg-teal-500" };
    if (avg >= 65) return { letter: "C+", color: "bg-cyan-500" };
    if (avg >= 60) return { letter: "C", color: "bg-blue-500" };
    if (avg >= 55) return { letter: "D+", color: "bg-yellow-500" };
    if (avg >= 50) return { letter: "D", color: "bg-orange-500" };
    return { letter: "F", color: "bg-red-500" };
  };

  const handleCalculate = () => {
    const newData = { ...data };
    Object.keys(newData).forEach((sid) => {
      const student = newData[sid];
      const scores = student.grades.map(g => parseFloat(g) || 0);
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      student.average = avg;
      student.letterGrade = getGrade(avg).letter;
    });
    setData(newData);
  };

  const handleInputChange = (sid: string, index: number, value: string) => {
    // Only allow numbers and one decimal point
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setData(prev => ({
        ...prev,
        [sid]: {
          ...prev[sid],
          grades: prev[sid].grades.map((g, i) => i === index ? value : g)
        }
      }));
    }
  };

  return (
    <Card className="glass-card shadow-2xl border-none">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
          <Calculator className="w-8 h-8 text-indigo-500" />
          Grade Calculator
        </CardTitle>
        <CardDescription className="text-lg">Enter scores for each subject to calculate average and final grade</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl overflow-hidden border border-border/50 bg-background/50 backdrop-blur-sm">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-foreground">Student ID</TableHead>
                {SUBJECTS.map(subj => (
                  <TableHead key={subj} className="text-center font-semibold text-foreground">{subj}</TableHead>
                ))}
                <TableHead className="text-center font-semibold text-foreground">Average</TableHead>
                <TableHead className="text-center font-semibold text-foreground">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence>
                {STUDENT_IDS.map((sid, idx) => (
                  <motion.tr
                    key={sid}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group border-b border-border/50 hover:bg-muted/20 transition-colors"
                  >
                    <TableCell className="font-medium text-foreground">{sid}</TableCell>
                    {SUBJECTS.map((_, i) => (
                      <TableCell key={i} className="text-center">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={data[sid].grades[i]}
                          onChange={(e) => handleInputChange(sid, i, e.target.value)}
                          className="w-20 mx-auto text-center bg-background/50 border-border/50 focus:border-indigo-500 transition-colors h-9"
                          placeholder="0"
                        />
                      </TableCell>
                    ))}
                    <TableCell className="text-center font-mono">
                      {data[sid].average !== null ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          {data[sid].average?.toFixed(2)}
                        </motion.span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {data[sid].letterGrade ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          <Badge
                            variant="secondary"
                            className={`px-3 py-1 text-sm font-bold text-white shadow-sm hover:opacity-90 ${getGrade(data[sid].average || 0).color}`}
                          >
                            {data[sid].letterGrade}
                          </Badge>
                        </motion.div>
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

        <motion.div
          className="mt-8 flex justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleCalculate}
            size="lg"
            className="w-full md:w-auto px-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30 text-lg transition-all duration-300"
          >
            Calculate Results
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  );
}
