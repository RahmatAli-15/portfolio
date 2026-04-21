import { motion } from 'framer-motion';
import { BrainCircuit, Sparkles, Trophy } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion';

function About() {
  return (
    <section id="about" className="section-shell">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.span variants={fadeUp} className="section-label">
          About Me
        </motion.span>
        <motion.h2 variants={fadeUp} className="section-title">
          Shipping <span className="accent-text">AI</span> products with production depth and <span className="accent-text">real-world impact</span>.
        </motion.h2>
        <motion.p variants={fadeUp} className="section-copy">
          I&apos;m an AI/ML Engineer specialising in Generative AI, multi-agent systems,
          and full-stack AI applications. At Miran World I ship production features for
          B2B fashion-tech clients - Virtual Try-On, AI photoshoots, market intelligence -
          using LangChain, LangGraph, FastAPI, and ReactJS. Previously at TraderPorts I
          cut trading analysis time from 15 min to 3 min with an Agentic AI system.
          B.Tech in IT from GGSIPU - 9.032 CGPA.
        </motion.p>
      </motion.div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.75 }}
          data-mouse-glow
          className="glass-panel rounded-[2rem] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan/30 bg-gradient-to-br from-cyan/20 via-blue/15 to-violet/20 text-4xl font-display font-semibold text-white shadow-cyan">
              RA
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-white">Rahmat Ali</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-gray-400">
                AI/ML Engineer · GenAI Developer · Full-Stack AI Builder
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: BrainCircuit,
                title: 'Agentic AI Systems',
                copy: 'Multi-agent orchestrations with LangGraph, RAG, and LLM tool-use across production workflows.',
              },
              {
                icon: Sparkles,
                title: 'Generative AI & LLMs',
                copy: 'GPT, Claude, Groq - prompt engineering, fine-tuning, and AI-first product design.',
              },
              {
                icon: Trophy,
                title: 'End-to-End Delivery',
                copy: 'From model training to FastAPI backend to React frontend - I own the full stack.',
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div
                key={title}
                data-mouse-glow="soft"
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <Icon size={20} className="text-cyan" />
                <h4 className="mt-4 text-base font-semibold text-white">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-gray-300">{copy}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6">
          {[
            ['4+', 'Production Features Shipped\nVirtual Try-On, AI photoshoots, market intelligence & inventory optimization - live for B2B clients.'],
            ['60%+', 'Avg. Performance Gains\nConsistent speedups across processing pipelines, APIs, and trader decision workflows.'],
          ].map(([title, copy], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 24, y: 24 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              data-mouse-glow
              className="glass-panel rounded-[2rem] p-6"
            >
              <p className="text-3xl font-semibold accent-text">{title}</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-6 text-gray-300">{copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
