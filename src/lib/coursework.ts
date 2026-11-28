/**
 * Relevant coursework. Only courses with public evidence of the work are listed,
 * and each links to that evidence. Add more from the LinkedIn course list as
 * their work is published: { name, area, evidence?: { label, href } }.
 */
export interface Course {
  name: string;
  area: "Biomedical" | "Electrical" | "Embedded systems" | "Engineering design" | "AI/ML";
  /** What the course work produced, in one line. */
  work: string;
  evidence?: { label: string; href: string };
}

export const COURSEWORK: Course[] = [
  {
    name: "Physiology for Engineers I & II",
    area: "Biomedical",
    work: "ODE models of cardiovascular, metabolic, cellular, and neural physiology in MATLAB/Simulink",
    evidence: { label: "Quantitative Physiology Models", href: "/projects/quantitative-physiology-models/" },
  },
  {
    name: "Biofluid Mechanics",
    area: "Biomedical",
    work: "Blood rheology, hydrostatics, stenosis flow, and a CPAP design-challenge simulation",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Biomechanics",
    area: "Biomedical",
    work: "Sagittal-plane knee equilibrium and patellar-tendon force model",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Bioperformance of Materials",
    area: "Biomedical",
    work: "Graphene-oxide fibroblast-recovery study design and degradation models",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Medical Instrument Architecture",
    area: "Biomedical",
    work: "Medical-device signal chain from measurand to display, with patient isolation",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Biomedical Signal Models",
    area: "Biomedical",
    work: "Electrode loading, sensor linearity, CMRR, noise, and filter design",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Intro to Mechatronic Design",
    area: "Embedded systems",
    work: "85+ ATmega328P sketches across 6 subsystems — pin matrix and timer explorer, 13-state ball-sort FSM + 3D RGB classifier, 4-DOF arm IK with anti-jitter filter, mechatronics labs (74HC595, PWM, HC-SR04, steppers). Interactive course workbench + 14 figures + 3 standalone simulators.",
    evidence: { label: "Robotic Pick-and-Place Arm", href: "/projects/robotic-pick-place-arm/" },
  },
  {
    name: "Design for Manufacturing",
    area: "Engineering design",
    work: "Where the modular knee brace started: SolidWorks design, manufacturing choices, and static FEA",
    evidence: { label: "Modular Knee Brace", href: "/projects/modular-knee-brace/" },
  },
  {
    name: "Circuits",
    area: "Electrical",
    work: "Circuit analysis — the basis for the instrumentation signal-chain models",
  },
  {
    name: "Signals & Systems",
    area: "Electrical",
    work: "CT Fourier transforms, convolution, FFT scaling, EEG alpha/beta analysis, and sEMG fatigue — 14 figures + an interactive browser explorer",
    evidence: { label: "BME Visualizations", href: "/projects/bme-visualizations/" },
  },
  {
    name: "Intro to Programming with AI",
    area: "AI/ML",
    work: "Programming foundations with AI-assisted development workflows (Summer 2026)",
  },
  {
    name: "Intro to Machine Learning with AI",
    area: "AI/ML",
    work: "Supervised learning, model evaluation, and practical ML with modern toolchains (Summer 2026)",
  },
  {
    name: "Applied Neural Networks",
    area: "AI/ML",
    work: "Neural-network architectures, training, and applied projects (Summer 2026)",
  },
];
