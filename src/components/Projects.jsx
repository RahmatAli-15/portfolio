import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Building2,
  Github,
  Sparkles,
  UtensilsCrossed,
  Volume2,
} from 'lucide-react';
import { cardHover, fadeUp, staggerFast, viewportOnce } from '../utils/motion';

const GITHUB_PROFILE_URL = 'https://github.com/RahmatAli-15';

const projects = [
  {
    icon: BrainCircuit,
    eyebrow: 'Market Intelligence',
    title: 'AI Fashion Market Intelligence Platform',
    description:
      'Production-grade Agentic AI platform for automated fashion market research - eliminated 70%+ manual analysis. ML trend forecasting with 40% accuracy improvement. MLOps pipeline with Docker + FastAPI + PostgreSQL.',
    highlight:
      'Built as a high-leverage decision system for fashion teams that needed faster trend analysis and sharper forecasting.',
    metric: '70%+ manual work reduced',
    tags: ['Agentic AI', 'RAG', 'MLOps', 'LangGraph', 'FastAPI'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    metricClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_42%)]',
  },
  {
    icon: Sparkles,
    eyebrow: 'Multimodal AI',
    title: 'AI Multimodal Fashion Assistant',
    description:
      'Built a multimodal assistant with Vision AI + LLMs for outfit analysis and 90%+ recommendation accuracy. Developed 7 autonomous agents, speech-to-text and TTS, and an LLM ranking engine that improved recommendations by 55%.',
    highlight:
      'Combined vision, language, voice, and agent orchestration to deliver a far more interactive and context-aware shopping assistant.',
    metric: '90%+ recommendation accuracy',
    tags: ['Vision AI', 'Agentic AI', 'Speech-to-Text', 'TTS', 'Multimodal'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-violet-400/20 bg-violet-400/10 text-violet-200',
    metricClass: 'border-violet-400/20 bg-violet-400/10 text-violet-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.12),transparent_42%)]',
  },
  {
    icon: BookOpen,
    eyebrow: 'Education AI',
    title: 'AI ClassMate',
    description:
      'Built an LLM academic assistant for students, teachers, and parents with chat, evaluations, predictions, and early-risk detection. Designed RAG-backed agents for doubt-solving, homework, performance insights, and parental dashboards.',
    highlight:
      'Designed to make school support more proactive by pairing academic assistance with risk signals and progress visibility.',
    metric: 'Multi-role academic assistant',
    tags: ['EdTech', 'Agentic AI', 'RAG', 'Predictions', 'Adaptive Learning'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
    metricClass: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.17),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_42%)]',
  },
  {
    icon: UtensilsCrossed,
    eyebrow: 'Personalization Engine',
    title: 'AI Meal Recommender GenAI Pipeline',
    description:
      'Built a meal recommendation system with 10+ autonomous agents, persistent profiling, classification pipeline, and end-to-end STT+TTS. Delivered 90%+ relevance, 80% fewer repeated inputs, and 60% less user effort.',
    highlight:
      'A conversational recommendation workflow focused on reducing repetitive user effort while preserving highly relevant outputs.',
    metric: '10+ autonomous agents',
    tags: ['Agentic AI', 'Recommender', 'Speech AI', 'Classification', 'Personalization'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
    metricClass: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.12),transparent_42%)]',
  },
  {
    icon: Building2,
    eyebrow: 'Full-Stack Platform',
    title: 'US Academy',
    description:
      'Implemented a full-stack school management system with React (Vite), FastAPI, and PostgreSQL. Built 10+ REST API modules, modeled 6 core entities, and added secure PDF upload/download flows with public/private static file handling.',
    highlight:
      'Focused on operational clarity, admin workflows, and secure file handling for a real school management environment.',
    metric: '10+ REST API modules',
    tags: ['Full-Stack', 'EdTech', 'FastAPI', 'PostgreSQL', 'React'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-blue-400/20 bg-blue-400/10 text-blue-200',
    metricClass: 'border-blue-400/20 bg-blue-400/10 text-blue-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_42%)]',
  },
  {
    icon: Volume2,
    eyebrow: 'Trading Intelligence',
    title: 'Voice-Driven Trading Insights Engine',
    description:
      'Combined LLM analysis, sentiment pipelines, and TTS output to turn dense market signals into fast, actionable trader briefings with measurable speed gains.',
    highlight:
      'Built to compress noisy market information into fast voice-ready insights that support quicker trader decisions.',
    metric: 'Fast voice-first briefings',
    tags: ['LangGraph', 'NLP', 'TTS', 'Analytics', 'FastAPI'],
    github: GITHUB_PROFILE_URL,
    iconClass: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
    metricClass: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(251,113,133,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.12),transparent_42%)]',
  },
];

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <motion.div initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeUp}>
        <span className="section-label">Projects</span>
        <h2 className="section-title">
          A few systems where AI moved from <span className="accent-text">idea to impact</span>.
        </h2>
        <p className="section-copy">
          Selected work across agentic workflows, retrieval systems, and applied ML products
          designed for real business speed and clarity.
        </p>
      </motion.div>

      <motion.div
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="group h-full"
          >
            <motion.div
              variants={cardHover}
              data-mouse-glow
              className="glass-panel relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6"
            >
              <div className={`absolute inset-0 opacity-90 ${project.overlayClass}`} />
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:scale-125" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute right-5 top-5 h-20 w-20 rounded-full border border-white/10 bg-white/5 blur-2xl" />

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gray-300">
                    {project.eyebrow}
                  </span>
                  <span className="font-display text-5xl leading-none text-white/10">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  <div
                    className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border shadow-cyan ${project.iconClass}`}
                  >
                    <project.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <div
                      className={`mt-4 inline-flex rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] ${project.metricClass}`}
                    >
                      {project.metric}
                    </div>
                  </div>
                </div>

                <p className="mt-6 flex-1 text-sm leading-7 text-gray-300">{project.description}</p>

                <div
                  data-mouse-glow="soft"
                  className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-md"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Why it stands out</p>
                  <p className="mt-3 text-sm leading-6 text-gray-300">{project.highlight}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-5 py-3 text-sm font-semibold text-white shadow-cyan transition hover:scale-[1.02]"
                  >
                    <Github size={16} />
                    View GitHub
                    <ArrowUpRight size={16} />
                  </a>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    Profile attached
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;
