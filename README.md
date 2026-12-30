# Tirumal Naik — Engineering Portfolio & Web App

A clean, deployable, fully functional portfolio web app for **Tirumala Shrinivas Naik (Tirumal Naik)**, 2nd-year Electronics and Communication Engineering student at **University Visvesvaraya College of Engineering (UVCE)**, Bengaluru.

Designed with an Apple-grade dark liquid-glass aesthetic, tactile physics, responsive mobile design, and interactive low-level engineering visualizers.

## Neon Coast — Miami Drive

Open [miami-drive.html](miami-drive.html) to play a standalone, responsive driving game featuring a Tesla Roadster, a procedurally generated Miami coastline, and eight controllable thrusters (four underbody and two per side).

- **Drive:** `W` / `↑` accelerate, `S` / `↓` brake, and `A` / `D` or the arrow keys steer.
- **Fly:** Hold `Q` to ascend and `E` to descend. Press `Z` for a barrel roll.
- **Boost:** Hold `Shift` for hyperdrive. Press `1`–`8` to fire individual thrusters; `X` fires all eight.
- **Pause:** Press `Esc`. Touch controls appear on phones and tablets.

---

## 🚀 Key Features

1. **Collapsible Certificate Dropdowns (Accordion)**:
   - Certificates are organized in sleek, space-efficient dropdown cards that stay compact by default.
   - Expanding any card reveals:
     - Core syllabus competencies
     - Issuing authority & completion date
     - Credential verification ID with direct links to the official Coursera verification page
     - High-resolution rendered certificate preview (WebP / PNG)
     - Direct button to view/download the original PDF certificate
     - One-click Fullscreen Lightbox Modal preview
   - Included Credentials:
     - **Fundamentals of Digital Design for VLSI Chip Design** (L&T EduTech · Coursera)
     - **Hands-on Introduction to Linux Commands and Shell Scripting** (IBM Skills Network · Coursera)
     - **Getting Started with Git and GitHub** (IBM · Coursera)
     - **CodeFury 9.0 Hackathon Participation Certificate** (IEEE UVCE)

2. **Resume Integration**:
   - Official 1-page engineering resume (`Tirumala_Shrinivas_Naik_Resume.pdf`) integrated directly into the header navigation, hero section, and dedicated academics card.
   - Instant "Download Resume" action button.
   - "Preview in Browser" glass modal for immediate inline document inspection.

3. **Academic Background & Achievements**:
   - **Institution**: University Visvesvaraya College of Engineering (UVCE), Bengaluru
   - **Degree**: B.E. in Electronics & Communication Engineering (Expected 2029)
   - **Academic Record**: UVCE CGPA: **8.14**, Class 12: **97.0%**, Class 10: **94.72%**
   - **Honors**: Jio Scholarship Awardee, CodeFury 9.0 Hackathon Participant.

4. **Engineering Projects**:
   - **Automatic Water Tap**: Touchless automatic tap prototype built with IR proximity sensors, Arduino, and solenoid valves to eliminate leakage and enhance hygiene.
   - **AI-Assisted Study Notes App**: Engineering lecture note organizer with synchronized slides, LaTeX formula reference, and PDF reflow, built in Antigravity IDE.
   - **On the Bench VLSI Builds**: 4-bit ALU, RV32I RISC-V pipelined core, and RTL-to-GDS physical implementation flow.

5. **Interactive Low-Level Visualizers**:
   - Real RTL terminal simulation loop (`iverilog`, `vvp`, `gtkwave`, `yosys`).
   - Interactive C/C++ memory allocation layout (`malloc`, pointers, heap addresses).
   - Live Verilog signal waveform timing diagram with animated playhead.
   - Step-by-step Insertion Sort algorithm visualizer.
   - Finite State Machine (FSM) state transition diagram.
   - Live Linux CPU utilization meters.

---

## 📁 Project Structure

```text
C:\study\career/
├── index.html                    # Main HTML5 entry point
├── css/
│   └── style.css                 # Apple liquid-glass styles & responsive rules
├── js/
│   ├── me.js                     # Personal config, contact info, & certificates data
│   ├── glass.js                  # Optical glass refraction filter
│   └── main.js                   # Interactive accordions, modals, and animation loops
├── assets/
│   ├── certificates/             # Certificate PDFs and high-res preview images
│   │   ├── digital-design-vlsi-coursera.pdf
│   │   ├── vlsi-coursera.webp / .png
│   │   ├── linux-commands-coursera.pdf
│   │   ├── linux-coursera.webp / .png
│   │   ├── git-github-coursera.pdf
│   │   ├── git-coursera.webp / .png
│   │   ├── codefury-9-participation.pdf
│   │   └── codefury-cert.webp / .png
│   ├── docs/
│   │   └── Tirumala_Shrinivas_Naik_Resume.pdf
│   ├── img/
│   │   ├── tirumal-portrait.webp
│   │   └── tirumal-portrait.jpg
│   ├── inter.woff2
│   ├── lumen.webp
│   └── lumina.webp
└── README.md
```

---

## 💻 Running Locally

This is a pure static web app with zero npm/build tool dependencies:

1. **Directly in browser**: Double-click [index.html](file:///C:/study/career/index.html).
2. **Using Python**:
   ```powershell
   cd C:\study\career
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in any browser.
3. **Using Node.js**:
   ```powershell
   npx serve C:\study\career
   ```

---

## 🌐 Deployment Instructions

### 1. GitHub Pages (Free)
1. Initialize a git repository:
   ```powershell
   cd C:\study\career
   git init
   git add .
   git commit -m "Initial portfolio release"
   ```
2. Create a repository on GitHub (e.g. `portfolio` or `username.github.io`).
3. Push to GitHub:
   ```powershell
   git remote add origin https://github.com/tejeshnaik-eng/portfolio.git
   git branch -M main
   git push -u origin main
   ```
4. In GitHub repository settings → **Pages**, select **Deploy from a branch** (`main` / root) and click **Save**.

### 2. Vercel
Run:
```powershell
npx vercel C:\study\career
```

### 3. Netlify
Drag and drop the `C:\study\career` folder directly into [Netlify Drop](https://app.netlify.com/drop) or run:
```powershell
npx netlify deploy --dir=C:\study\career --prod
```
