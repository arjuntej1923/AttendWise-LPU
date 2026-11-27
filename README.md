# 🎓 AttendWise LPU

### Smart Attendance Intelligence & Exam Eligibility Planner

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![OCR](https://img.shields.io/badge/OCR-Tesseract.js-orange?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Beta-yellow?style=for-the-badge)

## 📖 About the Project

AttendWise LPU is an intelligent attendance forecasting and examination eligibility planning platform developed specifically for students of Lovely Professional University.

University students are often concerned about their attendance percentages, examination eligibility, remaining classes, duty leaves and attendance bonuses. Manually calculating these values across multiple subjects can be time-consuming and confusing.

AttendWise LPU simplifies this process by combining Optical Character Recognition (OCR), academic calendar integration and mathematical forecasting into a single interactive application.

Instead of manually calculating attendance, students can upload their academic documents and generate a personalized attendance plan.

## 🎯 Project Objectives

- Simplify complex attendance calculations.
- Automate academic document extraction.
- Predict end-semester attendance.
- Estimate minimum classes required for examination eligibility.
- Calculate maximum achievable attendance.
- Help students make informed attendance decisions.
- Reduce manual calculations and human errors.

## 🚀 Application Workflow

### Step 01 — Intelligent Timetable Extraction

Students upload their UMS timetable screenshot. The application uses OCR to identify subject codes and weekly lecture distributions.

**Features:**

- Automatic timetable layout detection.
- Monday-to-Saturday scheduling support.
- Subject-wise weekly lecture calculation.
- Editable extracted timetable.
- Add or remove subjects manually.
- Manual verification before proceeding.
- Separate handling of makeup classes.

![Intelligent Timetable Extraction](screenshots/timetable.png)

---

### Step 02 — Current Attendance Analysis

Students upload their current UMS attendance report. The application extracts attendance information and organizes it into an editable subject-wise table.

**Extracted information includes:**

- Subject codes.
- Total conducted classes.
- Total attended classes.
- Approved duty leaves.

Students can verify and correct extracted information before generating their attendance forecast.

![Current Attendance Analysis](screenshots/attendance.png)

---

### Step 03 — Academic Calendar & Attendance Bonus

The application incorporates academic calendar information to calculate the remaining instructional period.

**Supported features:**

- Academic calendar image upload.
- University holiday list extraction.
- Semester commencement date.
- Attendance snapshot date.
- Last working date.
- Additional holiday configuration.
- First-week attendance bonus estimation.
- Dated adjustments for additional classes.
- Preloaded Autumn 2026 academic dates.

The forecasting engine excludes Sundays and configured holidays while accounting for scheduled Saturday classes.

![Academic Calendar and Bonus Configuration](screenshots/calendar.png)

---

### Step 04 — Intelligent Eligibility Report

After processing the academic information, AttendWise generates a personalized examination eligibility report.

**The report displays:**

- Current aggregate attendance.
- Current examination eligibility status.
- Minimum classes required to maintain eligibility.
- Maximum achievable attendance.
- Total remaining classes.
- Estimated safe absences.
- Subject-wise attendance recommendations.
- Projected final attendance percentages.

![Examination Eligibility Report](screenshots/eligibility.png)

The results shown above demonstrate a sample calculation and are not an official university eligibility decision.

## 🧠 Attendance Intelligence Engine

AttendWise combines OCR-based document processing with a rule-based forecasting engine.

The calculation considers:

- Current attendance records.
- Weekly subject schedules.
- Remaining academic working days.
- University holidays.
- Approved duty leaves.
- Estimated attendance bonuses.
- Additional class adjustments.

### Current Attendance

Attendance (%) = (Attended Classes / Conducted Classes) × 100

### Projected Attendance

Projected Attendance (%) = ((Current Attended Classes + Future Attended Classes) / (Current Conducted Classes + Future Conducted Classes)) × 100

### Eligibility Thresholds

| Requirement | Threshold used |
|---|---:|
| Aggregate attendance | 75% |
| Individual subject attendance | 65% |
| First-week bonus qualification | 90% attendance |
| Estimated attendance bonus | 10% |

These thresholds represent the application's current calculation assumptions. Students must verify the applicable official university regulations.

## 🏗️ System Architecture

```text
UMS Timetable ────────────┐
                          │
Current Attendance ───────┤
                          ├──► OCR Processing
Academic Calendar ────────┤          │
                          │          ▼
University Holidays ──────┘   Data Verification
                                     │
                                     ▼
                            Attendance Engine
                                     │
                                     ▼
                            Eligibility Report
```

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React.js | Interactive user interface |
| TypeScript | Type-safe application logic |
| Tesseract.js | Optical Character Recognition |
| CSS | Application styling |
| Git & GitHub | Version control |

## 💡 What Makes AttendWise Different?

Unlike basic attendance calculators, AttendWise integrates multiple academic documents into a unified attendance planning workflow.

| Feature | Basic Calculator | AttendWise LPU |
|---|---|---|
| Manual attendance calculation | Yes | Yes |
| OCR timetable extraction | Typically no | Yes |
| Attendance report extraction | Typically no | Yes |
| Academic calendar integration | Typically no | Yes |
| Holiday-aware forecasting | Typically no | Yes |
| Duty leave estimation | Varies | Yes |
| Subject-wise recommendations | Varies | Yes |
| Maximum achievable attendance | Varies | Yes |

## 💻 Installation & Setup

Clone the repository:

```bash
git clone https://github.com/arjuntej1923/AttendWise-LPU.git
```

Navigate to the project directory:

```bash
cd AttendWise-LPU
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔮 Future Roadmap

- Enhanced OCR accuracy.
- Improved mobile experience.
- Interactive attendance analytics.
- Personalized attendance alerts.
- Downloadable attendance reports.
- Multiple semester support.
- Multi-university compatibility.
- Progressive Web App support.

## ⚠️ Disclaimer

AttendWise LPU is an independent student-developed project and is not officially affiliated with Lovely Professional University.

OCR-extracted information must be manually verified. Attendance predictions are estimates and may change due to timetable modifications, additional classes, holidays and university regulations.

The current bonus calculation uses an estimated per-subject allocation model. Official bonus allocation rules have not been verified.

Students should always refer to the official UMS portal for their final attendance and examination eligibility.

## 👨‍💻 Developer

**M. Arjun Tej**

B.Tech — Computer Science and Engineering  
Lovely Professional University

GitHub: [arjuntej1923](https://github.com/arjuntej1923)

## ⭐ Support the Project

If you find this project useful, consider starring the repository and sharing it with fellow students.

Contributions, feedback and suggestions are welcome.

---

### Plan Smarter. Attend Better. Stay Eligible.

**Built for students, by a student.**