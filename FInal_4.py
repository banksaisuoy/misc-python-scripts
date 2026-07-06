import tkinter as tk
from tkinter import ttk

class Bonus:
    @staticmethod
    def countBonus(scores):
        return sum(1 for s in scores if s >= 60)

    @staticmethod
    def calBonus(scores, salaries):
        total = 0
        for s, sal in zip(scores, salaries):
            if s >= 60:
                total += sal * 0.20
        return total

def main():
    root = tk.Tk()
    root.title("โปรแกรมคำนวณโบนัสพนักงาน")

    frame = ttk.Frame(root, padding=10)
    frame.pack()

    ttk.Label(frame, text="พนักงาน").grid(row=0, column=0, padx=5)
    ttk.Label(frame, text="คะแนน").grid(row=0, column=1, padx=5)
    ttk.Label(frame, text="เงินเดือน").grid(row=0, column=2, padx=5)
    ttk.Label(frame, text="โบนัส").grid(row=0, column=3, padx=5)
    ttk.Label(frame, text="รวม").grid(row=0, column=4, padx=5)

    entries_score = []
    entries_salary = []
    labels_bonus = []
    labels_total = []

    for i in range(5):
        ttk.Label(frame, text=f"คนที่ {i+1}").grid(row=i+1, column=0, padx=5, pady=2)
        e1 = ttk.Entry(frame, width=10)
        e2 = ttk.Entry(frame, width=10)
        e1.grid(row=i+1, column=1, padx=5, pady=2)
        e2.grid(row=i+1, column=2, padx=5, pady=2)
        lbl_bonus = tk.Label(frame, text="-", width=12, anchor="w")
        lbl_bonus.grid(row=i+1, column=3, padx=5, pady=2)
        lbl_total = tk.Label(frame, text="-", width=12, anchor="w")
        lbl_total.grid(row=i+1, column=4, padx=5, pady=2)
        entries_score.append(e1)
        entries_salary.append(e2)
        labels_bonus.append(lbl_bonus)
        labels_total.append(lbl_total)

    result1 = ttk.Label(frame, text="จำนวนผู้ได้โบนัส: -")
    result1.grid(row=6, column=0, columnspan=5, pady=5)

    result2 = ttk.Label(frame, text="โบนัสรวม: -")
    result2.grid(row=7, column=0, columnspan=5, pady=5)

    def calculate():
        scores = []
        salaries = []
        for e1, e2 in zip(entries_score, entries_salary):
            try:
                s = float(e1.get())
            except:
                s = 0
            try:
                sal = float(e2.get())
            except:
                sal = 0
            scores.append(s)
            salaries.append(sal)

        for i, (s, sal) in enumerate(zip(scores, salaries)):
            if s >= 60:
                b = sal * 0.20
                labels_bonus[i].config(text=f"{b:.2f}", fg="green")
                labels_total[i].config(text=f"{sal+b:.2f}", fg="green")
            else:
                b = 0
                labels_bonus[i].config(text=f"{b:.2f}", fg="red")
                labels_total[i].config(text=f"{sal+b:.2f}", fg="red")

        eligible = Bonus.countBonus(scores)
        total_bonus = Bonus.calBonus(scores, salaries)
        result1.config(text=f"จำนวนผู้ได้โบนัส: {eligible}")
        result2.config(text=f"โบนัสรวม: {total_bonus:.2f} บาท")

    btn = ttk.Button(frame, text="คำนวณ", command=calculate)
    btn.grid(row=8, column=0, columnspan=5, pady=10)

    root.mainloop()

if __name__ == "__main__":
    main()
