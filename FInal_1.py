import tkinter as tk
from tkinter import ttk

def get_grade(avg):
    if avg >= 80: return "A"
    elif avg >= 75: return "B+"
    elif avg >= 70: return "B"
    elif avg >= 65: return "C+"
    elif avg >= 60: return "C"
    elif avg >= 55: return "D+"
    elif avg >= 50: return "D"
    else: return "F"

def main():
    subjects = ["INFO212", "INFO363", "INFO262"]
    student_ids = ["6715224004","6715224023","6715224032","6715224011","6715224009"]

    root = tk.Tk()
    root.title("โปรแกรมคำนวณเกรดเฉลี่ยของข้อที่ 1")
    frame = ttk.Frame(root, padding=10)
    frame.pack()

    entries = {}
    labels = {}

    ttk.Label(frame, text="รหัส น.ศ.").grid(row=0, column=0, padx=5, pady=5)
    for j, subj in enumerate(subjects, start=1):
        ttk.Label(frame, text=subj).grid(row=0, column=j, padx=5, pady=5)
    ttk.Label(frame, text="เกรด").grid(row=0, column=len(subjects)+1, padx=5, pady=5)
    ttk.Label(frame, text="ค่าเฉลี่ย").grid(row=0, column=len(subjects)+2, padx=5, pady=5)

    for i, sid in enumerate(student_ids, start=1):
        ttk.Label(frame, text=sid).grid(row=i, column=0, padx=5, pady=5, sticky="w")
        row_entries = []
        for j in range(len(subjects)):
            e = ttk.Entry(frame, width=6)
            e.grid(row=i, column=j+1, padx=5, pady=5)
            row_entries.append(e)
        entries[sid] = row_entries

        grade_lbl = ttk.Label(frame, text="-")
        grade_lbl.grid(row=i, column=len(subjects)+1, padx=5, pady=5)
        avg_lbl = ttk.Label(frame, text="-")
        avg_lbl.grid(row=i, column=len(subjects)+2, padx=5, pady=5)
        labels[sid] = (grade_lbl, avg_lbl)

    def calculate():
        for sid in student_ids:
            scores = []
            for e in entries[sid]:
                try:
                    val = float(e.get())
                except:
                    val = 0
                scores.append(val)
            avg = sum(scores)/len(scores)
            grade = get_grade(avg)
            grade_lbl, avg_lbl = labels[sid]
            grade_lbl.config(text=grade)
            avg_lbl.config(text=f"{avg:.2f}")

    btn = ttk.Button(frame, text="คำนวณ", command=calculate)
    btn.grid(row=len(student_ids)+1, column=0, columnspan=5, pady=10)

    root.mainloop()

if __name__ == "__main__":
    main()
