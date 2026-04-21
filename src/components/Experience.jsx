import { motion } from 'framer-motion';
import { BriefcaseBusiness, ChartSpline } from 'lucide-react';
import { fadeUp, viewportOnce } from '../utils/motion';

const experienceItems = [
  {
    title: 'AI/ML Engineer · Miran World',
    period: 'Dec 2025 - Present',
    icon: BriefcaseBusiness,
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    markerClass: 'border-cyan/30 bg-[#0f1520]',
    metricClass: 'border-cyan/25 bg-cyan/10 text-cyan',
    titleClass: 'text-white',
    periodClass: 'text-cyan',
    dotClass: 'bg-cyan',
    bullets: [
      {
        text: 'Designed end-to-end GenAI pipelines with LangChain, LangGraph & OpenAI GPT - automated fashion-tech workflows',
        metric: '60%+ faster',
      },
      {
        text: 'Built multi-agent AI systems & RAG pipelines for KactusLab AI - shipped Virtual Try-On, AI photoshoots, market intelligence & inventory optimization',
        metric: '4+ features',
      },
      {
        text: 'Developed LLM inference APIs with FastAPI + PostgreSQL using prompt engineering & RAG',
        metric: '40% perf gain · sub-100ms',
      },
      {
        text: 'Delivered full-stack AI in Python, ReactJS & Tailwind CSS - LLM-driven decision intelligence accelerating client workflows',
        metric: '2-3x faster',
      },
    ],
  },
  {
    title: 'AI/ML Engineer · TraderPorts',
    period: 'Jan 2025 - Dec 2025',
    icon: ChartSpline,
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    markerClass: 'border-cyan/30 bg-[#0f1520]',
    metricClass: 'border-cyan/25 bg-cyan/10 text-cyan',
    titleClass: 'text-white',
    periodClass: 'text-cyan',
    dotClass: 'bg-cyan',
    bullets: [
      {
        text: 'Architected multi-route Agentic AI system with LangGraph & LLMs to automate trading workflows - news analysis, chart insights, investment logic',
        metric: '15 min -> 3 min',
      },
      {
        text: 'Built NLP sentiment pipeline classifying and scoring market headlines in real-time',
        metric: '150+ daily',
      },
      {
        text: 'Integrated LLM commentary with Text-to-Speech (TTS) for voice-driven live trading insights',
        metric: '60% faster',
      },
      {
        text: 'Applied ML & statistical modeling to surface hidden trading patterns - automated repetitive analysis across all market environments',
      },
    ],
  },
  {
    title: 'Web Development Intern · Orbitor',
    period: 'Nov 2023 - Dec 2023',
    icon: BriefcaseBusiness,
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    markerClass: 'border-cyan/30 bg-[#0f1520]',
    metricClass: 'border-cyan/25 bg-cyan/10 text-cyan',
    titleClass: 'text-white',
    periodClass: 'text-cyan',
    dotClass: 'bg-cyan',
    bullets: [
      {
        text: 'Developed 2 end-to-end frontend applications using HTML, CSS, and JavaScript',
      },
      {
        text: 'Crafted responsive and visually engaging UI with modern design practices',
      },
      {
        text: 'Built dynamic features using JavaScript for DOM manipulation and event handling',
      },
      {
        text: 'Ensured cross-browser compatibility and mobile-first responsiveness',
      },
      {
        text: 'Focused on clean code structure and performance optimization',
      },
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <motion.div initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeUp}>
        <span className="section-label">Experience</span>
        <h2 className="section-title">
          A timeline of shipping <span className="accent-text">intelligent systems</span> in production.
        </h2>
        <p className="section-copy">
          Two production roles across fashion-tech AI and algorithmic trading - building
          Agentic AI, RAG pipelines, LLM APIs, NLP systems, and full-stack AI products that
          hit real performance targets.
        </p>
      </motion.div>

      <div className="relative mt-16">
        <div className="timeline-line absolute left-4 top-0 h-full w-px sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-10">
          {experienceItems.map((item, index) => {
            const isRight = index % 2 === 1;
            const Icon = item.icon;

            return (
              <div key={item.title} className="relative grid gap-4 sm:grid-cols-2 sm:gap-12">
                <div className={`${isRight ? 'sm:order-2' : ''} pl-12 sm:pl-0`}>
                  <motion.div
                    initial={{ opacity: 0, x: isRight ? 50 : -50, y: 30 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    data-mouse-glow
                    className="glass-panel rounded-[2rem] p-6"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${item.iconClass}`}
                      >
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className={`text-xl font-semibold ${item.titleClass}`}>{item.title}</h3>
                        <p className={`mt-1 text-sm ${item.periodClass}`}>{item.period}</p>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-4 text-sm leading-7 text-gray-300">
                      {item.bullets.map((bullet) => (
                        <li key={`${item.title}-${bullet.text}`} className="flex gap-3">
                          <span className={`mt-2 h-2 w-2 rounded-full ${item.dotClass}`} />
                          <div>
                            <span>{bullet.text}</span>
                            {bullet.metric ? (
                              <span
                                className={`ml-2 inline-flex rounded-full border px-3 py-1 text-xs font-medium leading-5 ${item.metricClass}`}
                              >
                                {bullet.metric}
                              </span>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                <div className={`${isRight ? 'sm:order-1' : ''} hidden sm:block`} />

                <div
                  className={`absolute left-4 top-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border shadow-cyan sm:left-1/2 ${item.markerClass}`}
                >
                  <div className="h-3 w-3 rounded-full bg-accent-gradient" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
