import type { Project } from "@/lib/projects";

const REPO = "https://github.com/jonnyterrero/Intro-to-Mech-Design";
const PAGES = "https://jonnyterrero.github.io/Intro-to-Mech-Design";

export const introToMechDesign: Project = {
  slug: "intro-to-mech-design",
  name: "Intro to Mechatronic Design",
  tagline:
    "A full course's worth of ATmega328P mechatronics — 85+ sketches across 6 subsystems, 14 engineering figures, 3 live simulators, and a 5-tab interactive workbench.",
  division: "engineering",
  priority: "featured",
  status: "Completed",
  statusNote: "Course deliverables · Spring 2026 · live simulators",
  role: "Independent — all firmware, figures, and simulators; 2-person for the arm final project (see Robotic Arm)",
  timeline: "Spring 2026",
  stack: [
    "Arduino Uno / ATmega328P",
    "C/C++ (85+ sketches)",
    "74HC595 TDM",
    "HC-SR04 ultrasonic",
    "28BYJ-48 stepper",
    "HTML + Tailwind + vanilla JS simulators",
    "matplotlib (180 DPI)",
    "GitHub Pages",
  ],
  liveUrl: PAGES,
  repoUrl: REPO,
  extraLinks: [
    { label: "Interactive course workbench (5 tabs)", href: `${PAGES}/` },
    { label: "Ball-sort FSM + 3D RGB classifier simulator", href: `${PAGES}/ball-sort-fsm.html` },
    { label: "4-DOF arm IK + anti-jitter simulator", href: `${PAGES}/robotic-arm-ik.html` },
    { label: "Mechatronics labs simulator (74HC595, PWM, HC-SR04, steppers)", href: `${PAGES}/mechatronics-labs.html` },
    { label: "Visual architecture index", href: `${REPO}/blob/main/VISUAL_ARCHITECTURE_INDEX.md` },
  ],
  summary:
    "A full semester of ATmega328P mechatronics distilled into something a stranger can actually explore. 85+ verified Arduino sketches across six subsystems, 14 × 180-DPI engineering figures regenerated from matplotlib, three standalone browser simulators, and a 5-tab interactive workbench that ties it all together. Robotic-arm-specific work has its own project page; this one covers the general course scope — pin-matrix and timer conflicts, labs 1–3 progression, display and sensor subsystems, stepper trajectories, and the full-stack handoff extension.",
  accentColor: "amber",
  imageSrc: "/images/bme-visualizations/mech-design/repo_master_architecture_and_pin_matrix.png",
  imageAlt:
    "Master repo architecture and ATmega328P pin matrix: 20 digital/analog pins (D0–D13, A0–A5) mapped across hardware timers (Timer0, Timer1, Timer2) and the SAR ADC multiplexer, with pin-usage reconciled across 85+ sketches",
  capabilityDetails: {
    "biomedical-embedded":
      "ATmega328P firmware across sensors, actuators, displays, and comms — reconciled against a single pin-matrix so timer and ADC conflicts are explicit.",
    "core-engineering":
      "Course-wide system engineering: 85+ sketches reduced to one architecture, 14 publication-quality figures, and three browser simulators that make the underlying models testable.",
    fullstack:
      "Handoff-system extension: Arduino → Python serial bridge → FastAPI + SQLite/Postgres → React/Next.js dashboard, documented as a 5-layer architecture.",
  },
  caseStudy: {
    problem: [
      {
        type: "p",
        text: "A mechatronics course usually leaves behind 20 or 30 one-off Arduino sketches, a few bench demos, and almost nothing a stranger can read. The engineering is real; the record is not. The goal here was to produce a semester of work that someone outside the course can open, run, and interrogate — not just a code dump.",
      },
    ],
    requirements: [
      {
        type: "table",
        columns: ["#", "Requirement", "Target", "Actual"],
        rows: [
          ["R1", "Browsable record", "A single landing page covers every subsystem with navigable sections", "Met — 5-tab interactive workbench at the Pages URL"],
          ["R2", "Live, interactive demos", "Each major concept has a simulator with sliders over its real parameters", "Met — three standalone simulators (ball-sort FSM, 4-DOF IK, mechatronics labs)"],
          ["R3", "Reproducible figures", "Every engineering figure regenerates from a single Python command", "Met — 14 figures at 180 DPI, `python3 generate_*.py` per subsystem"],
          ["R4", "Pin-matrix consistency", "No two sketches silently clash on a hardware timer or ADC channel", "Met — master pin-matrix figure reconciles conflicts across all 85+ sketches"],
          ["R5", "Deployment", "Published to the public web, not just the repo", "Met — live at jonnyterrero.github.io/Intro-to-Mech-Design/"],
        ],
      },
    ],
    architecture: [
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/repo_master_architecture_and_pin_matrix.png",
        alt: "Master repo architecture and ATmega328P pin matrix: 20 digital/analog pins (D0–D13, A0–A5), hardware timers (Timer0, Timer1, Timer2), SAR ADC multiplexer, and a cross-sketch pin-usage table that resolves conflicts",
        caption: "Master architecture and ATmega328P pin matrix — 20 pins, three hardware timers, and the SAR ADC muxer, with per-sketch pin usage reconciled so conflicts are explicit instead of silent.",
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/core_labs_1_to_3_progression_and_signals.png",
        alt: "Core mechatronics labs 1–3 progression: from analog / debounced-digital input (Lab 1), through PWM and basic actuation (Lab 2), to multi-sensor integration (Lab 3), with each lab's signal traces annotated",
        caption: "Core labs 1–3 progression — the scaffolded path through analog I/O, debouncing, PWM, and multi-sensor integration, with signal traces at each stage.",
      },
    ],
    decisions: [
      {
        type: "decision",
        title: "One repo, one architecture — not one folder per lab",
        chosen:
          "All 85+ sketches live under one repo with a master pin-matrix, a VISUAL_ARCHITECTURE_INDEX, and per-subsystem README + DIAGRAMS. Browsers land on a 5-tab workbench, not on a file tree.",
        alternative: "A folder per lab with its own README, no cross-reference.",
        tradeoff:
          "The pin-matrix reveals timer / ADC conflicts between sketches that would otherwise sit silent; the workbench gives outsiders a readable entry point. Cost: more upfront indexing work, and one place to break if the repo structure moves.",
      },
      {
        type: "decision",
        title: "Standalone HTML simulators instead of a React/Next app",
        chosen:
          "Three zero-build pages (`ball-sort-fsm.html`, `robotic-arm-ik.html`, `mechatronics-labs.html`) that run from GitHub Pages or a `file://` URL.",
        alternative: "A unified React + bundled toolchain.",
        tradeoff:
          "Each simulator still opens in four years with no dependency reinstall — the same durability argument used for BME Visualizations. Cost: duplicated UI boilerplate across the three pages, and no shared state.",
      },
      {
        type: "decision",
        title: "180 DPI publication figures, regenerated from matplotlib",
        chosen:
          "Every engineering figure is a `generate_*.py` script in-repo. Running one command rebuilds the full 14-figure set.",
        alternative: "Hand-drawn diagrams or PowerPoint exports.",
        tradeoff:
          "When a parameter in the firmware changes (link length, pin assignment, filter constant), the figure is regenerated instead of redrawn. Cost: matplotlib layout work is slower than dragging boxes in a drawing tool.",
      },
    ],
    implementation: [
      {
        type: "list",
        items: [
          "Firmware: 85+ Arduino Uno sketches across 6 subsystems (`final-project/`, `final_project_final_code/`, `robotic-arm/`, `labs/`, `03_App-Development-Framework/`, `visuals/`).",
          "Final project (ball-sort FSM): 13-state cycle (S0–S12) with a 4-step in-place swap-repair FSM, 3D Euclidean RGB classifier, 7-station EEPROM calibration (`0xB011C0DE`), and an arbitrary user target sequence (`BRYG`).",
          "4-DOF robotic arm firmware generations 1–4: manual → no-jitters polished → taught-pose pick-and-place → analytical IK (`arm_kinematics.h`: L₁ = 100 mm, L_eff = 80 mm, z₀ = 50 mm, D ∈ [22, 171] mm).",
          "Mechatronics labs: Lab 1 (analog / digital I/O), Lab 2 (PWM + basic actuation), Lab 3 (multi-sensor), 4-digit seven-segment TDM with 74HC595, HC-SR04 time-of-flight zones, 28BYJ-48 stepper half-step / wave-drive, and the KYLEauto trajectory subsystem.",
          "Full-stack arm-handoff extension: Arduino firmware @ 115200 baud → Python serial bridge → FastAPI + SQLite/Postgres → React/Next.js dashboard (documented as a 5-layer architecture).",
          "Three standalone simulators (zero-build HTML): the ball-sort FSM cycle scrubber, the 4-DOF IK + anti-jitter simulator, and the mechatronics-labs page (TDM, PWM comparator, HC-SR04 zones, steppers).",
          "5-tab interactive course workbench (`index.html`) that embeds all three simulators plus a 14-figure lightbox gallery.",
        ],
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/pwm_led_waveforms_and_voltage_control.png",
        alt: "PWM waveforms at varying duty cycles and the resulting time-averaged voltage on an RC-filtered LED output, with the ADC = 819 (4.00 V) comparator threshold annotated",
        caption: "PWM waveforms + the ADC = 819 (4.00 V) comparator used to gate LED behaviour in the display labs.",
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/seven_segment_multiplexing_and_74hc595.png",
        alt: "Four-digit seven-segment time-division multiplexing driven by a 74HC595 shift register: per-digit refresh timing, segment-map table, and a worked example counting 0000–0628 mm",
        caption: "4-digit seven-segment TDM with a 74HC595 — per-digit refresh timing, segment map, and a 0000–0628 mm counter worked out end to end.",
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/ultrasonic_distance_zones_and_timing.png",
        alt: "HC-SR04 ultrasonic time-of-flight timing diagram: trigger pulse, echo return, speed-of-sound distance conversion, and four distance zones (near, mid, far, out-of-range) with their state transitions",
        caption: "HC-SR04 time-of-flight timing and the four distance zones (near / mid / far / out-of-range) that drive the handover build's STOP_HAND behaviour over on the Robotic Arm project.",
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/motor_and_stepper_control_profiles.png",
        alt: "DC-motor bidirectional control profile and 28BYJ-48 stepper drive sequences (half-step and wave-drive), with winding energization patterns and resulting shaft-angle vs time",
        caption: "DC motor + 28BYJ-48 stepper control profiles — half-step and wave-drive winding patterns and the shaft angles they produce.",
      },
      {
        type: "image",
        src: "/images/bme-visualizations/mech-design/kyleauto_architecture_and_timeline.png",
        alt: "KYLEauto subsystem architecture and command timeline: trajectory planner, step scheduler, and sensor monitor, with an annotated command sequence across a full run",
        caption: "KYLEauto subsystem architecture and command timeline — planner, scheduler, and sensor monitor across a full run.",
      },
    ],
    verification: [
      {
        type: "p",
        text: "What's been verified: all 85+ sketches compile; every engineering figure regenerates from its matplotlib script; the three standalone simulators load and respond on the deployed Pages site; and the pin matrix was reconciled against the full sketch set so no two sketches silently share a hardware timer or ADC channel.",
      },
      {
        type: "pending",
        text: "Not yet published: per-simulator parameter-sweep validation against the closed-form derivations (law of cosines for IK, Parseval for FFT), and a browser compatibility matrix for the three simulators. The simulators are teaching surfaces, not validated reference implementations.",
      },
    ],
    failures: [
      {
        type: "list",
        items: [
          "Hardware-timer and ADC collisions between early sketches were only caught after the master pin matrix was drawn — the figure is also a bug-finding tool, not just documentation.",
          "The arm's IK required an anti-jitter revision (EMA + slew-rate limiter) after raw servo writes produced visible twitch. The pipeline is written up in the Robotic Pick-and-Place Arm project's failures section.",
        ],
      },
    ],
    limitations: [
      {
        type: "list",
        items: [
          "Teaching / exploration surface, not validated reference implementations. The browser simulators approximate the underlying models for intuition; serious design work should use the firmware against real hardware.",
          "The anti-jitter simulator uses a single first-order EMA plus a linear slew limiter — real servo dynamics include dead-band, backlash, and loaded-arm inertia that the simulator does not model.",
          "Pin matrix is reconciled against the sketch set as of the last repo commit; new sketches can reintroduce conflicts until the matrix is regenerated.",
          "Full-stack handoff diagram documents the architecture; the pipeline itself is a course-scope implementation, not a production service.",
          "Course project — not peer-reviewed, not safety-certified.",
        ],
      },
    ],
  },
};
