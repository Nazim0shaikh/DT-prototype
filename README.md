# University Management System (UMS) - Lost & Found Interactive Prototype

A high-fidelity, mobile-first interactive prototype demonstrating a **Design Thinking Solution**: **Instant Match Notifications for the University Lost & Found Facility**.

This prototype recreates the existing university student dashboard UI with high visual accuracy (layout, colors, gradients, iconography, and navigation) and seamlessly integrates the new **Lost & Found** feature with real-time match simulation.

---

## 📸 1. Visual Design Recreation

Built from the reference screenshot of the university student mobile app:
- **Palette**: Warm ivory/cream background (`#fbf9f5`), apricot/peach pill buttons (`#fedabf`), orange-to-red badge gradients (`linear-gradient(135deg, #ff7444, #f34d35)`), and energetic orange brand accents (`#ea580c`).
- **Header**: Gradient 3-bar hamburger menu, centered bold "Dashboard" title, and interactive notification bell with active badge count (`20` &rarr; `21` on match).
- **Sub-instruction**: *"Click on the plus button to add menu grids."*
- **Grid Architecture**: 3-column rounded-card layout matching all original cards:
  1. **Announce** (Badge: `9`, Megaphone icon with soundwaves)
  2. **Edu Revolution** (Red-accented card outline, Laptop with Mortarboard)
  3. **Fee Statement** (Hand with currency note)
  4. **Attendance** (Badge: `92 %`, Clipboard with checkmark)
  5. **Assignment** (Badge: `10`, Notepad with checklist and pencil)
  6. **Results** (Badge: `8.78`, Report sheet with pie and bar charts)
  7. **Exams** (Badge: `9`, Exam paper with pencil)
  8. **RMS Status** (Monthly calendar with status check)
  9. **Practical Feedback** (Presentation board with star & students)
  10. **View Marks** (Badge: `x`, Organizational breakdown tree)
  11. **Time table** (Badge: `x`, Schedule block tree)
  12. **Lost & Found (NEW)**: Custom-crafted card adhering strictly to the university app's design language, with backpack and location radar icon and pulsing `NEW` / `1 MATCH` badge.
- **Bottom Navigation**: 4 tabs matching the original app (`Dashboard`, `Happenings`, `RMS`, `View Marks`) + Android soft navigation bar indicators.

---

## 🚀 2. The 7-Screen Interactive User Flow

The prototype includes all 7 specified screens and working transitions:

### Screen 1 – University Dashboard
- Displays the recreated student dashboard.
- Clicking the **Lost & Found** card smoothly transitions into the module.
- Clicking any other card displays responsive university toasts (e.g. Attendance status, Fee statements, Assignments).
- Clicking the notification bell opens the notification center drawer.

### Screen 2 – Lost & Found Home
- Central campus recovery facility hub.
- Two core actions:
  - **Report a Lost Item** (Primary highlight)
  - **Report a Found Item** (Citizen registration)
- **My Reported Items**: Displays live status (`● Awaiting Match` or `🔔 Match Found!`).
- **Recent Campus Registrations**: Feed of recent items logged across campus security desks.

### Screen 3 – Report a Lost Item
- Pre-filled student badge (*Aryan Sharma • Reg No: 12204589 • Block 34 Hostel*).
- One-tap quick presets (*boAt Earbuds, Student ID Card, Casio Calculator, Laptop Charger*).
- Full input form: Item name, Category, Last seen campus block, Date & Time, Identifying colors/features, Context description.
- Interactive photo attachment preview.
- In-app & SMS notification preference toggles.
- Click **"Submit Lost Item Report"** to save to local state.

### Screen 4 – Lost Item Report Confirmation
- Green animated checkmark and unique reference tag (e.g. `#UMS-LF-2026-8942`).
- Report summary card with real-time status: `● Active - Awaiting Match`.
- Notice: *"Your lost item report has been recorded in the central UMS database..."*
- **Presentation Simulation Box**:
  - Contains an interactive **"Trigger Simulated Match Now"** button with a 4-second auto-trigger countdown.

### Screen 5 – Simulated Instant Match Notification
- **Drop-down Push Banner**: Slides down smoothly from the top of the mobile device:
  - `🔔 Potential Match Found!`
  - *"A found item matching your report 'boAt Airdopes 141' has been registered at Block 34 Security Desk."*
  - Match confidence: `98%`.
- **Top Bar Notification Bell**: Increments dynamically from **20 &rarr; 21** with a bouncing animation.
- **Auditory Chime**: Synthesized via the Web Audio API (soft dual-tone chime without external media files).
- **Interactive Navigation**: Tapping the banner or notification drawer item navigates directly to Screen 6.

### Screen 6 – Match Details
- Match confidence meter: `98% High Confidence`.
- **Side-by-side verification comparison**:
  - Found item details registered by Campus Security (*Officer Rakesh Kumar, Block 34 Desk*).
  - Custody Reference ID: `SEC-B34-CUSTODY-89`.
  - Item preview image and itemized matching attributes (Brand, Location proximity, Specific scratches/silicone tip).
- Primary call to action: **"Proceed to Claim Item"**.

### Screen 7 – Claim / Verification
- Student verification details and ownership proof input (*e.g., Bluetooth device name or specific serial mark*).
- Clear physical recovery protocol:
  - Designated office: **Block 34, Ground Floor Room 102 (Security Office)**.
  - Timings: Mon – Sat, 9:00 AM – 5:00 PM.
  - Requirement: Physical University Student ID Card.
- Click **"Confirm & Submit Claim Request"** to trigger the final claim confirmation modal:
  - **"Claim request submitted successfully!"**
  - **"Please visit the designated Lost & Found office and verify ownership before collecting your item."**
  - Displays generated Digital Claim Token (`CLAIM-B34-9042`) with QR code.
  - Button to return to University Dashboard.

---

## 🛠️ 3. Presentation & Evaluator Features

1. **Quick Stepper Navigation**: A top bar (`1. Dashboard` &rarr; `2. Hub` &rarr; `3. Report` &rarr; `4. Confirmation` &rarr; `5. Match Alert` &rarr; `6. Match Details` &rarr; `7. Claim`) allowing presenters to jump directly to any stage of the story.
2. **⚡ Simulate Instant Match Button**: Trigger the match notification at any point during live demos.
3. **📱 Device Frame Toggle**: Switch between a realistic smartphone bezel with camera punch-hole/status bar and an edge-to-edge view.
4. **🔄 Reset Demo**: Instantly resets prototype state, notifications, and badges to the initial condition.
5. **Zero External Dependencies**: Standalone HTML5, CSS3, and JavaScript with embedded SVG icons—runs offline in any modern browser.

---

## 🏃 4. How to Run

### Method 1: Direct File Open (Fastest)
Double-click `index.html` or open it directly in Google Chrome, Microsoft Edge, or Safari.

### Method 2: Local HTTP Server
Run with Node.js:
```bash
npm start
# or
node server.js
```
Then visit: `http://localhost:3000`
