# ⚡ EVision — Interactive EV Charging & Smart Mobility Experience

> A futuristic, interactive web application simulating real-time electric vehicle (EV) battery dynamics, home/public charging states, smart notifications, and seamless journey transitions.

---

## 📌 Project Overview

**EVision** is designed to demonstrate how a modern electric vehicle interacts with smart environments—bridging home charging setups and public road scenarios. Built with clean, vanilla front-end technologies, it focuses on rich interactive state management, custom micro-animations, and a high-end glassmorphic UI design.

---

## 🎯 Key Features

- **🔋 Dynamic Battery & Simulation Engine:** Generates realistic state-of-charge metrics, low-battery warnings, dynamic bar updates, and full-charge visual states.
- **🏠 Dual Scenario Environments:** 
  - **Home Scenario:** Simulates home plug-in activity, system alerts, and charging controls.
  - **Outside / Road Scenario:** Displays live road navigation, public station interaction, real-time cost estimation, and status metrics.
- **⚡ Interactive Charging States:** Custom CSS keyframe animations for charging pulses, battery glow effects, and completion popups.
- **🔔 Smart Notification System:** Dynamic alerts covering critical, low, and normal battery thresholds alongside completed charging events.
- **🚗 Journey Transition:** Smooth animated end-of-trip experience utilizing state-driven vehicle movement (`driveAway` sequence).
- **💎 Premium UI/UX:** Built using glassmorphism, responsive CSS Grid/Flexbox layouts, dynamic backdrop blur filters, and subtle ambient glows.

---

## 🖥️ System Architecture & User Flow

⚡ EVision Application
                           │
                           ▼
                    🚗 EV Landing UI
                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
         ▼                                   ▼
  🏠 Home Scenario                   🛣️ Outside Scenario
         │                                   │
         ▼                                   ▼
  🔌 Home Charging                     ⚡ Public Station
         │                                   │
         └─────────────────┬─────────────────┘
                           │
                           ▼
                    🔋 Battery Update
                           │
                           ▼
                 🚗 Journey Completion

---

## 📁 Repository Structure
EVision/
│
├── index.html          # Main HTML structure and UI scenarios
├── style.css           # Glassmorphism design system, keyframes & animations
├── script.js           # Simulation engine, battery logic & UI state handlers
├── README.md           # Project documentation
│
└── assets/
├── cars/           # Vehicle graphics & transparent visual assets
├── icons/          # UI icons & indicator SVGs
├── logos/          # Brand & header logos
├── backgrounds/    # Environmental background assets
└── screenshots/    # Repository previews and demo captures


---

## 🧩 Tech Stack

| Layer | Technology | Usage |
| :--- | :--- | :--- |
| **Markup** | HTML5 | Semantic structure, scenario components, dynamic layout containers |
| **Styling** | CSS3 | Custom properties, Glassmorphism design (`backdrop-filter`), CSS Grid, keyframe animations |
| **Logic** | JavaScript (ES6+) | Battery dynamic state calculation, DOM manipulation, notification queuing, scenario routing |

---

## 🚀 Getting Started

### Prerequisites
All you need is a modern web browser (Chrome, Edge, Firefox, Safari).

### Local Setup
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/EVision.git](https://github.com/your-username/EVision.git)