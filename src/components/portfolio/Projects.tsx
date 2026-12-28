import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import heartImg from "@/assets/HeartDisease.svg";
import houseImg from "@/assets/HousePrice.svg";
import unitedImg from "@/assets/united.png";
import naturalImg from "@/assets/NLP.png";
import rnnImg from "@/assets/RNN.png";
import CreditImg from "@/assets/CreditRisk.svg";
import signImg from "@/assets/SignLanguage.svg";
import sentimentImg from "@/assets/Sentiment.svg";
import movieImg from "@/assets/MovieRecommendation.svg";

type Visual = "neural" | "terminal" | "chart";
type Project = {
  id: string; starred: boolean; title: string; category: string; tagline: string;
  description: string; stack: string[]; github: string; live?: string; image?: string; visual: Visual; metric?: string;
};

const PROJECTS: Project[] = [
  /* ── Starred ── */
  {
    id: "project-sign-language", starred: true, title: "Sign Language Recognition", category: "Deep Learning & Computer Vision",
    tagline: "Recognizing American Sign Language signs from your webcam in real time.",
    // metric: "66.92% top-5 accuracy across 250 signs", // from your README; remove the leading // to show it
    description: "A real-time web app that recognizes 250 isolated American Sign Language (ASL) signs from webcam input. MediaPipe extracts hand, face, and body landmarks in the browser, and a PyTorch Bidirectional GRU with Attention, served by FastAPI over WebSockets, classifies each completed gesture.",
    stack: ["PyTorch", "BiGRU", "MediaPipe", "FastAPI", "React"],
    github: "https://github.com/AOISYNM/real-time-sign-language-recognition",
    live: "https://sign-recognition-ycvr.onrender.com/", image: signImg, visual: "neural",
  },
  {
    id: "project-one", starred: true, title: "Sentiment Analysis", category: "Deep Learning & NLP",
    tagline: "Turning raw text into insight by detecting the sentiment behind the words.",
    description: "A sentiment analysis web app that classifies text as positive, negative, or neutral using Python-based NLP techniques. Includes text preprocessing, model-driven prediction, and a deployed interface for testing your own input in real time.",
    stack: ["GRU", "RNN", "HuggingFace", "FastAPI", "Scikit-learn"],
    github: "https://github.com/AOISYNM/sentiment-analysis",
    live: "https://sentiment-analysis-pe9b.onrender.com/",image:sentimentImg, visual: "neural",
  },
  
  {
    id: "project-two", starred: true, title: "House Price Prediction", category: "Data Science & Machine Learning",
    tagline: "Uncovering housing market patterns through data analysis and predictive modeling.",
    description: "A data science project that analyzes housing data to identify patterns and factors affecting property prices. Uses data visualization and machine learning techniques to explore and predict house values.",
    stack: ["Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
    github: "https://github.com/AOISYNM/DA_Practice/tree/main/House_Pred",
    live: "https://aoisynm-house-price-predction.streamlit.app/", image: houseImg, visual: "terminal",
  },
  {
    id: "project-three", starred: true, title: "United Travels and Tours", category: "Web Development",
    tagline: "A real-world digital experience built for United Travels and Tours (As an Intern).",
    description: "Worked on  a travel website for United Travels and Tours to showcase destinations and travel services through a professional, user-friendly experience. Built with Next.js, TypeScript, and Tailwind CSS to deliver a responsive interface for real-world business needs.",
    stack: ["Next.js", "Tailwind CSS", "Prisma", "TypeScript"],
    github: "https://github.com/Ghost9841/united-travel-tour",
    live: "https://www.unitedtravels.co.uk/", image: unitedImg, visual: "chart",
  },
  {
    id: "project-four", starred: true, title: "Credit Risk Prediction", category: "Machine Learning",
    tagline: "Predicting loan default risk with SHAP explanations and probability calibration.",
    // metric: "ROC-AUC 0.xx", // add your real result, then remove the leading //
    description: "An end-to-end machine learning project focused on predicting credit risk and evaluating loan applicants' financial reliability. Explores data preprocessing, feature engineering, model training, and risk classification to estimate default probability and support data-driven lending decisions using Python.",
    stack: ["FastAPI", "Scikit-learn", "XGBoost", "SHAP"],
    github: "https://github.com/AOISYNM/Credit_Risk",
    live: "https://credit-risk-1-8tp8.onrender.com/", image: CreditImg, visual: "neural",
  },
  
   {
    id: "project-five", starred: false, title: "Heart Disease Risk Predictor", category: "Machine Learning",
    tagline: "Turning clinical health data into machine learning-powered risk estimates.",
    description: "An interactive machine learning application that estimates heart disease risk using clinical parameters such as age, cholesterol, and other factors. Built with Logistic Regression and Streamlit to deliver real-time predictions.",
    stack: ["Scikit-learn", "Streamlit", "Pandas", "NumPy"],
    github: "https://github.com/AOISYNM/Heart_Disease_Predictor",
    live: "https://punjan-heartdisease.streamlit.app/", image: heartImg, visual: "neural",
  },
  
  {
    id: "project-six", starred: false, title: "Movie Recommendation System", category: "Machine Learning & Recommendation Systems",
    tagline: "Discover your next favorite movie through your current Favourites.",
    description: "A movie recommendation system that analyzes movie similarities, genres, and user preferences to suggest films tailored to individual interests. Implements content-based filtering and similarity-based recommendation techniques to explore personalized movie discovery.",
    stack: ["ML", "FastAPI", "NumPy", "Scikit-learn"],
    github: "https://github.com/AOISYNM/Movie-Recommendation.git",
    live: "https://movie-recommendation-6hhj.onrender.com",image:movieImg, visual: "terminal",
  },
  {
    id: "project-seven", starred: false, title: "Emotion Classifier (NLP)", category: "Data Science & NLP",
    tagline: "Predicts the emotion behind a piece of text.",
    metric: "86.16% test accuracy · Logistic Regression + TF-IDF",
    description: "An NLP project exploring how text data can be processed and analyzed to extract meaningful insights. Includes text preprocessing and emotion classification using Python-based NLP techniques.",
    stack: ["Pandas", "NumPy", "NLTK", "Scikit-learn"],
    github: "https://github.com/AOISYNM/DA_Practice/tree/main/NLP",
    live: "https://aoisynm-emotion-classifier.streamlit.app/", image: naturalImg, visual: "chart",
  },
  {
    id: "project-eight", starred: false, title: "Next-Word Text Predictor (RNN)", category: "Deep Learning",
    tagline: "Predicts the words most likely to come next in whatever you type.",
    metric: "85,271 training sequences · 8,978-word vocabulary",
    description: "An interactive next-word prediction app built with TensorFlow and Keras. An LSTM trained on 85,271 sequences from 3,038 quotes predicts the words most likely to follow your text, with confidence scores and an adjustable creativity setting.",
    stack: ["NumPy", "Pandas", "TensorFlow", "Keras"],
    github: "https://github.com/AOISYNM/DA_Practice/tree/main/RNN",
    live: "https://aoisynm-next-text-predictor.streamlit.app/", image: rnnImg, visual: "neural",
  },
  {
    id: "project-nine", starred: false, title: "Student Grading System", category: "Analysis & Visualization",
    tagline: "Simplifying student assessment through automated grading.",
    description: "A student grading system designed to organize student marks and simplify grade calculation. The project focuses on making academic assessment more efficient and presenting student results in a structured format.",
    stack: ["C", "Data Structures", "Pandas", "NumPy"],
    github: "https://github.com/AOISYNM/School-Grading-System", visual: "chart",
  },
];

/* ── Theme + helpers ── */
const displayFont = { fontFamily: "'Cinzel Decorative', 'Cinzel', serif" };
const bodyFont = { fontFamily: "'Cinzel', serif" };
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const starred = PROJECTS.filter((p) => p.starred);
const others = PROJECTS.filter((p) => !p.starred);
const pad = (n: number) => String(n).padStart(2, "0");
const GRID_BG = {
  backgroundImage: "linear-gradient(rgba(232,229,224,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,229,224,0.04) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
};
const SVG_PROPS = { viewBox: "0 0 400 300", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full", "aria-hidden": true };

/* ── Generated visuals (used when a project has no screenshot) ── */
const NN_LAYERS = [4, 6, 6, 3];
const NN_X = [56, 150, 250, 344];
const nnY = (count: number, i: number) => 48 + (i * 204) / (count - 1);
const NN_NODES = NN_LAYERS.flatMap((count, l) =>
  Array.from({ length: count }, (_, i) => ({ key: `${l}-${i}`, x: NN_X[l], y: nnY(count, i), hot: (l * 7 + i * 3) % 4 === 0 }))
);
const NN_EDGES = NN_LAYERS.slice(0, -1).flatMap((count, l) =>
  Array.from({ length: count }, (_, a) =>
    Array.from({ length: NN_LAYERS[l + 1] }, (_, b) => ({
      x1: NN_X[l], y1: nnY(count, a), x2: NN_X[l + 1], y2: nnY(NN_LAYERS[l + 1], b),
      hot: (a * 3 + b * 5 + l * 2) % 9 === 0,
    }))
  ).flat()
);
const NN_PARTICLE_EDGES = NN_EDGES.filter((e) => e.hot).slice(0, 7);

function NeuralVisual({ animate }: { animate: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <radialGradient id="nn-glow">
          <stop offset="0%" stopColor="#FF3B16" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FF3B16" stopOpacity="0" />
        </radialGradient>
      </defs>
      {NN_EDGES.map((e, i) => (
        <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.hot ? "#D5220F" : "#E8E5E0"} strokeOpacity={e.hot ? 0.55 : 0.08} strokeWidth={e.hot ? 1.2 : 0.8} />
      ))}
      {NN_NODES.map((n) => (
        <g key={n.key}>
          {n.hot && <circle cx={n.x} cy={n.y} r={16} fill="url(#nn-glow)" />}
          <circle cx={n.x} cy={n.y} r={6} fill={n.hot ? "#FF3B16" : "#050505"} stroke={n.hot ? "#FF3B16" : "#E8E5E0"} strokeOpacity={n.hot ? 1 : 0.35} strokeWidth={1.5} />
        </g>
      ))}
      {animate && !reduce && NN_PARTICLE_EDGES.map((e, k) => (
        <circle key={k} r={2.4} fill="#FF3B16">
          <animateMotion dur={`${2.6 + (k % 3)}s`} begin={`${k * 0.55}s`} repeatCount="indefinite" path={`M${e.x1} ${e.y1} L${e.x2} ${e.y2}`} />
        </circle>
      ))}
    </svg>
  );
}

const TERMINAL_LINES = [[0, 70, 1], [0, 150, 0], [1, 110, 0], [1, 170, 1], [2, 90, 0], [1, 130, 0], [0, 60, 0], [0, 140, 1]];

function TerminalVisual() {
  return (
    <svg {...SVG_PROPS}>
      <rect x="40" y="40" width="320" height="220" rx="6" fill="#0D0D0D" stroke="#E8E5E0" strokeOpacity="0.18" />
      <line x1="40" y1="68" x2="360" y2="68" stroke="#E8E5E0" strokeOpacity="0.12" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={54 + i * 14} y={51} width="7" height="7" rx="1.5" fill={i === 0 ? "#D5220F" : "#E8E5E0"} fillOpacity={i === 0 ? 1 : 0.25} />
      ))}
      {TERMINAL_LINES.map(([indent, w, hot], i) => (
        <rect key={i} x={58 + indent * 22} y={88 + i * 21} width={w} height="6" rx="3" fill={hot ? "#FF3B16" : "#E8E5E0"} fillOpacity={hot ? 0.9 : 0.22} />
      ))}
      <rect x="206" y="253" width="9" height="14" fill="#FF3B16" className="animate-pulse motion-reduce:animate-none" />
    </svg>
  );
}

const CHART_BARS = [38, 62, 48, 80, 58, 92, 70, 108];

function ChartVisual() {
  const barX = (i: number) => 56 + i * 36;
  const points = CHART_BARS.map((h, i) => `${barX(i) + 9},${252 - h - 18}`).join(" ");
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="bar-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D5220F" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#720909" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="44" x2="356" y1={72 + i * 60} y2={72 + i * 60} stroke="#E8E5E0" strokeOpacity="0.1" />
      ))}
      {CHART_BARS.map((h, i) => (
        <rect key={i} x={barX(i)} y={252 - h} width="18" height={h} rx="2" fill="url(#bar-fill)" />
      ))}
      <polyline points={points} fill="none" stroke="#FF3B16" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {CHART_BARS.map((h, i) => (
        <circle key={i} cx={barX(i) + 9} cy={252 - h - 18} r="3.5" fill="#050505" stroke="#FF3B16" strokeWidth="2" />
      ))}
    </svg>
  );
}

function ProjectVisual({ project, animate = false }: { project: Project; animate?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed) {
    return <img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />;
  }
  return (
    <div aria-hidden="true" className="relative h-full w-full overflow-hidden bg-[#050505]" style={GRID_BG}>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(114,9,9,0.45) 0%, transparent 70%)" }} />
      <div className="relative h-full w-full">
        {project.visual === "neural" && <NeuralVisual animate={animate} />}
        {project.visual === "terminal" && <TerminalVisual />}
        {project.visual === "chart" && <ChartVisual />}
      </div>
    </div>
  );
}

/* ── Shared pieces ── */
function VisualLink({ project, animate = false }: { project: Project; animate?: boolean }) {
  return (
    <a href={project.live ?? project.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} ${project.live ? "live demo" : "on GitHub"} (opens in a new tab)`} className="group/shot relative block h-full w-full focus-visible:outline-none after:pointer-events-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#FF3B16]">
      <div className="h-full w-full transition-transform duration-500 group-hover/shot:scale-105 motion-safe:group-hover/card:scale-110 motion-reduce:transform-none">
        <ProjectVisual project={project} animate={animate} />
      </div>
    </a>
  );
}

function TechBadges({ stack, small = false }: { stack: string[]; small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {stack.map((tech) => (
        <li key={tech} style={bodyFont} className={`inline-flex items-center gap-2 rounded-full border border-[#FF3B16]/25 bg-gradient-to-r from-[#720909]/35 to-[#720909]/5 font-semibold tracking-[0.1em] text-[#E8E5E0] transition-colors duration-300 hover:border-[#FF3B16]/60 ${small ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-xs"}`}>
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-[#FF3B16]" />
          {tech}
        </li>
      ))}
    </ul>
  );
}

function CornerBrackets() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 h-2 w-2 border-l-2 border-t-2 border-[#FF3B16]/50 transition-all duration-300 group-hover:-left-[11px] group-hover:-top-[11px] group-hover:border-[#FF3B16]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 h-2 w-2 border-b-2 border-r-2 border-[#FF3B16]/50 transition-all duration-300 group-hover:-bottom-[11px] group-hover:-right-[11px] group-hover:border-[#FF3B16]" />
    </>
  );
}

const BUTTON_SPRING = { type: "spring", stiffness: 400, damping: 20 } as const;

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const base = `group relative inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-none border-2 font-bold uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B16] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
    compact ? "h-11 px-4 text-[11px] tracking-[0.14em]" : "h-11 px-2 text-[10px] tracking-[0.1em]"
  }`;
  const layout = compact
    ? "grid w-full grid-cols-1 gap-5 sm:max-w-md sm:grid-cols-2 lg:w-60 lg:max-w-none lg:grid-cols-1"
    : "grid w-full grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4";
  const arrow = "h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";
  const links = [
    { href: project.live, Icon: Globe, text: "Project Demo", label: `View ${project.title} live (opens in a new tab)`, skin: "border-[#D5220F] bg-[#A30D0D] text-white hover:bg-[#D5220F]" },
    { href: project.github, Icon: Github, text: "Source Code", label: `View ${project.title} source code on GitHub (opens in a new tab)`, skin: "border-[#E8E5E0]/40 bg-transparent text-[#E8E5E0] hover:border-[#E8E5E0]/70 hover:bg-[#E8E5E0]/10" },
  ];
  return (
    <div className={layout}>
      {links.map(({ href, Icon, text, label, skin }) => href && (
        <motion.a key={text} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.96 }} transition={BUTTON_SPRING} style={bodyFont} className={`${base} ${skin}`}>
          <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
          {text}
          <ArrowUpRight aria-hidden="true" className={arrow} />
          <CornerBrackets />
        </motion.a>
      ))}
    </div>
  );
}

const CARD_SPRING = { type: "spring", stiffness: 260, damping: 17 } as const;

/* ── Starred showcase: two cards per row ── */
function Showcase({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <motion.div key={project.id} initial={{ opacity: 0, y: reduce ? 0 : 90, scale: reduce ? 1 : 0.88 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.5, ease: EASE, delay: (i % 2) * 0.25 }} className="flex min-w-0 hover:z-10">
        <motion.article whileHover={reduce ? undefined : { y: -12, scale: 1.035 }} transition={CARD_SPRING} className="group/card relative flex w-full min-w-0 flex-col rounded-2xl border border-[#D5220F] bg-[#0D0D0D] p-4 transition-[border-color,box-shadow] duration-500 hover:border-[#FF3B16] hover:shadow-[0_20px_60px_-10px_rgba(255,59,22,0.45)] sm:p-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#050505]">
            <VisualLink project={project} animate />
          </div>
          <div className="relative mt-4 flex flex-1 flex-col gap-3">
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-0 select-none font-black leading-none transition-transform duration-500 motion-safe:group-hover/card:-translate-y-3 motion-safe:group-hover/card:scale-110" style={{ ...displayFont, fontSize: "clamp(4.5rem, 8vw, 6.5rem)", color: "transparent", WebkitTextStroke: "1px rgba(232,229,224,0.1)" }}>
              {pad(i + 1)}
            </span>
            <p style={bodyFont} className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[#9A9692]">{project.category}</p>
            <h3 style={displayFont} className="relative -mx-[0.1em] bg-gradient-to-b from-[#FF3B16] to-[#D5220F] bg-clip-text px-[0.1em] pb-[0.1em] text-xl font-bold leading-[1.2] tracking-[0.02em] text-transparent transition-transform duration-300 motion-safe:group-hover/card:translate-x-1.5 sm:text-2xl">{project.title}</h3>
            <p style={bodyFont} className="relative text-sm leading-relaxed tracking-[0.02em] text-[#E8E5E0]">{project.tagline}</p>
            {project.metric && <p style={bodyFont} className="relative text-sm font-bold tracking-[0.08em] text-[#FF3B16]">{project.metric}</p>}
            <TechBadges stack={project.stack} small />
            <div className="mt-auto pb-1 pt-3">
              <ProjectLinks project={project} />
            </div>
          </div>
        </motion.article>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Other projects: compact index ── */
function OtherRow({ project, number, variants }: { project: Project; number: number; variants: Variants }) {
  return (
    <motion.li variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="group relative border-b border-[#E8E5E0]/10 transition-colors duration-300 hover:bg-[#0D0D0D]">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-gradient-to-b from-[#FF3B16] to-[#D5220F] transition-transform duration-300 group-hover:scale-y-100" />
      <div className="grid gap-5 transition-transform duration-500 motion-safe:group-hover:scale-[1.02] px-3 py-6 sm:px-5 md:grid-cols-[3.5rem_9rem_minmax(0,1fr)] md:gap-x-6 md:py-7 lg:grid-cols-[3.5rem_10rem_minmax(0,1fr)_auto] lg:items-center">
        <p style={displayFont} className="hidden text-2xl font-black tracking-[0.04em] text-[#9A9692] transition-colors duration-300 group-hover:text-[#FF3B16] md:block">{pad(number)}</p>
        <div className="w-full max-w-[16rem] md:max-w-none">
          <div className="aspect-[16/9] overflow-hidden rounded-sm border border-[#E8E5E0]/10 bg-[#050505] md:aspect-[4/3]">
            <VisualLink project={project} />
          </div>
        </div>
        <div className="min-w-0">
          <p style={displayFont} className="mb-2 text-lg font-black tracking-[0.04em] text-[#FF3B16] md:hidden">{pad(number)}</p>
          <h4 style={displayFont} className="text-xl font-bold tracking-[0.02em] text-[#E8E5E0] transition-colors duration-300 group-hover:text-[#FF3B16] sm:text-2xl">{project.title}</h4>
          <p style={bodyFont} className="mt-2 text-sm leading-relaxed tracking-[0.02em] text-[#9A9692]">{project.tagline}</p>
          {project.metric && (
            <p style={bodyFont} className="mt-2 text-sm font-bold tracking-[0.08em] text-[#FF3B16]">{project.metric}</p>
          )}
          <div className="mt-3">
            <TechBadges stack={project.stack} small />
          </div>
        </div>
        <div className="md:col-start-3 lg:col-start-4 lg:row-start-1">
          <ProjectLinks project={project} compact />
        </div>
      </div>
    </motion.li>
  );
}

/* ── Section ── */
export default function Projects() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 70, scale: reduce ? 1 : 0.94 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.4, ease: EASE } },
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative overflow-hidden bg-[#050505] py-20 sm:py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#720909] to-transparent" />
      <div className="container relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mx-auto mb-14 max-w-2xl text-center md:mb-20 lg:mx-0 lg:text-left">
          <motion.h2 id="projects-heading" variants={fadeUp} style={displayFont} className="pb-1 text-[length:clamp(2rem,9vw,5.5rem)] font-black leading-[1.08] tracking-[0.02em]">
            <span className="block text-[#E8E5E0]">My</span>{" "}
            <span className="-mx-[0.2em] -mt-[0.1em] block bg-gradient-to-b from-[#FF3B16] to-[#D5220F] bg-clip-text px-[0.2em] pb-[0.15em] pt-[0.1em] text-transparent">Projects</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={bodyFont} className="mt-6 text-base leading-[1.9] tracking-[0.02em] text-[#9A9692] sm:text-lg">
            A closer look at my work. Each project links to its code on GitHub, plus a live demo where available. The starred projects are the highlights, and the others show the breadth of what I do.
          </motion.p>
        </motion.div>

        {starred.length > 0 && <Showcase projects={starred} />}

        {others.length > 0 && (
          <div className="mt-20 md:mt-28">
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} className="mb-8 text-center md:mb-10 lg:text-left">
              <motion.h3 variants={fadeUp} style={displayFont} className="text-[length:clamp(1.75rem,6vw,3rem)] font-black leading-[1.1] tracking-[0.02em]">
                <span className="text-[#E8E5E0]">Other </span>
                <span className="bg-gradient-to-b from-[#FF3B16] to-[#D5220F] bg-clip-text px-[0.1em] text-transparent">Projects</span>
              </motion.h3>
            </motion.div>
            <ol className="border-t border-[#E8E5E0]/10">
              {others.map((project, i) => (
                <OtherRow key={project.id} project={project} number={i + 1} variants={fadeUp} />
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
