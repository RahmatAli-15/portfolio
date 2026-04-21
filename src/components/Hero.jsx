import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-scroll';
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion';
import { buildGmailComposeUrl, EMAIL_ADDRESS, RESUME_URL } from '../utils/links';

const roles = [
  'AI/ML (Full Stack Engineer)',
  'GenAI Developer',
  'AI/ML Engineer',
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const emailLink = buildGmailComposeUrl({
    to: EMAIL_ADDRESS,
    subject: 'Portfolio Inquiry for Rahmat Ali',
  });

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentRole.slice(0, displayText.length + 1);
          setDisplayText(next);

          if (next === currentRole) {
            setTimeout(() => setIsDeleting(true), 1100);
          }
        } else {
          const next = currentRole.slice(0, displayText.length - 1);
          setDisplayText(next);

          if (!next) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 45 : 90,
    );

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[8%] top-28 h-48 w-48 rounded-full bg-cyan/20 blur-3xl"
          animate={{ y: [0, -24, 0], x: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[12%] top-40 h-72 w-72 rounded-full bg-violet/20 blur-3xl"
          animate={{ y: [0, 18, 0], x: [0, -18, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue/15 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <motion.span variants={fadeUp} className="section-label">
            Available for AI product building
          </motion.span>

          <div className="overflow-hidden">
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <motion.span variants={fadeUp} className="block">
                Hi,
              </motion.span>
              <motion.span variants={fadeUp} className="mt-2 block sm:mt-3">
                I am Rahmat Ali
              </motion.span>
            </h1>
          </div>

          <motion.div variants={fadeUp} className="mt-6 h-10 text-xl font-medium sm:text-2xl">
            <span className="accent-text">{displayText}</span>
            <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-cyan align-middle" />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Building intelligent systems that think, learn, and scale.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              to="projects"
              smooth
              duration={600}
              offset={-90}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-cyan transition hover:scale-[1.02]"
            >
              View My Work
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan/40 hover:bg-white/10"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-4">
            {[
              {
                href: 'https://github.com/RahmatAli-15',
                label: 'GitHub',
                icon: Github,
              },
              {
                href: 'https://www.linkedin.com/in/rahmatali2002',
                label: 'LinkedIn',
                icon: Linkedin,
              },
              {
                href: emailLink,
                label: 'Email',
                icon: Mail,
              },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan/40 hover:text-white hover:shadow-cyan"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            data-mouse-glow
            className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.18),transparent_40%)]" />
            <div className="relative z-10">
              <div className="mb-8 flex items-center justify-between text-sm text-gray-300">
                <span>GenAI · ML · DL · Full Stack Engineer</span>
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-cyan">
                  Shipping to prod
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: 'Agentic AI & LLMs',
                    copy: 'LangGraph, LangChain, RAG, OpenAI GPT, Claude, Groq, Fine-tuning',
                    accent: 'border-teal-400/30 bg-teal-400/10 text-teal-300',
                  },
                  {
                    title: 'Machine Learning',
                    copy: 'Scikit-learn, NLP, Forecasting, Feature Eng, Anomaly Detection',
                    accent: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
                  },
                  {
                    title: 'Deep Learning',
                    copy: 'PyTorch, TensorFlow, CNNs, RNNs, Transformers, Embeddings',
                    accent: 'border-pink-400/30 bg-pink-400/10 text-pink-300',
                  },
                  {
                    title: 'Full-Stack & MLOps',
                    copy: 'FastAPI, React, Docker, CI/CD, Vector DBs, PostgreSQL',
                    accent: 'border-blue-400/30 bg-blue-400/10 text-blue-300',
                  },
                ].map(({ title, copy, accent }) => (
                  <motion.div
                    key={title}
                    whileHover={{ y: -6, scale: 1.01 }}
                    data-mouse-glow="soft"
                    className={`rounded-2xl border p-4 ${accent}`}
                  >
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-200">{copy}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
