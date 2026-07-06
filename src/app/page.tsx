"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GradeCalculator from "@/components/GradeCalculator";
import BonusCalculator from "@/components/BonusCalculator";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500 dark:from-indigo-400 dark:to-teal-300 drop-shadow-sm mb-4">
          Premium Calculators
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Manage student grades and employee bonuses with a modern, elegant interface.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-5xl"
      >
        <Tabs defaultValue="grades" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 glass shadow-lg rounded-full p-1 h-14">
            <TabsTrigger
              value="grades"
              className="rounded-full text-base font-medium data-[state=active]:bg-indigo-500 data-[state=active]:text-white transition-all duration-300 h-full"
            >
              Grade Calculator
            </TabsTrigger>
            <TabsTrigger
              value="bonus"
              className="rounded-full text-base font-medium data-[state=active]:bg-teal-500 data-[state=active]:text-white transition-all duration-300 h-full"
            >
              Bonus Calculator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="grades" className="mt-0 outline-none">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <GradeCalculator />
            </motion.div>
          </TabsContent>

          <TabsContent value="bonus" className="mt-0 outline-none">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <BonusCalculator />
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </main>
  );
}
