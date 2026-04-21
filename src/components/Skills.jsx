import { motion } from 'framer-motion';
import {
  Blocks,
  BrainCircuit,
  Code2,
  Cpu,
  Settings2,
  Wrench,
} from 'lucide-react';
import { fadeUp, staggerFast, viewportOnce } from '../utils/motion';

const skillGroups = [
  {
    title: 'Generative AI / LLMs',
    icon: BrainCircuit,
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    skills: ['OpenAI GPT', 'Claude', 'Groq', 'Prompt Engineering', 'RAG', 'LLM Fine-tuning', 'Agentic AI', 'LangChain', 'LangGraph'],
  },
  {
    title: 'Machine Learning',
    icon: Blocks,
    iconClass: 'border-violet-400/20 bg-violet-400/10 text-violet-300',
    skills: ['Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Feature Engineering', 'NLP', 'Statistical Analysis'],
  },
  {
    title: 'Deep Learning',
    icon: Cpu,
    iconClass: 'border-pink-400/20 bg-pink-400/10 text-pink-300',
    skills: ['TensorFlow', 'PyTorch', 'CNNs', 'RNNs', 'Transformers', 'Transfer Learning'],
  },
  {
    title: 'Programming & Frameworks',
    icon: Code2,
    iconClass: 'border-blue-400/20 bg-blue-400/10 text-blue-300',
    skills: ['Python', 'FastAPI', 'Flask', 'Streamlit', 'SQL', 'PostgreSQL', 'JavaScript', 'ReactJS', 'Java'],
  },
  {
    title: 'MLOps & DevOps',
    icon: Settings2,
    iconClass: 'border-amber-400/20 bg-amber-400/10 text-amber-300',
    skills: ['Docker', 'CI/CD', 'Model Deployment', 'Vector Databases', 'API Development'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    iconClass: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
    skills: ['Git', 'GitHub', 'Cursor', 'Antigravity', 'Codex', 'Azure', 'Postman', 'VS Code', 'Jupyter Notebook', 'Figma'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <motion.div initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeUp}>
        <span className="section-label">Skills</span>
        <h2 className="section-title">
          The <span className="accent-text">stack behind</span> my AI systems and product delivery.
        </h2>
        <p className="section-copy">
          A toolkit spanning model orchestration, classical machine learning, full-stack
          engineering, and production deployment.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, delay: index * 0.07 }}
              data-mouse-glow
              className="glass-panel rounded-[2rem] p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${group.iconClass}`}
                >
                  <Icon size={20} />
                </span>
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              </div>

              <motion.div
                variants={staggerFast}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-6 flex flex-wrap gap-3"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={fadeUp}
                    whileHover={{ scale: 1.04, y: -4 }}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-gray-200 transition hover:border-cyan/40 hover:shadow-cyan"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
