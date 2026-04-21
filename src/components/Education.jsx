import { motion } from 'framer-motion';
import { GraduationCap, School } from 'lucide-react';
import { cardHover, fadeUp, staggerFast, viewportOnce } from '../utils/motion';

const educationItems = [
  {
    icon: GraduationCap,
    title: 'B.Tech in Information Technology',
    institution: 'Guru Gobind Singh Indraprastha University, New Delhi',
    period: '2021 - 2025',
    eyebrow: 'Undergraduate Program',
    scoreLabel: 'CGPA',
    score: '9.032',
    summary:
      'A strong engineering base built through technical depth, disciplined problem-solving, and project-led execution.',
    tags: [
      'Engineering',
      'Consistency',
      'Technical foundation',
      'Problem solving',
      'Project driven',
    ],
    iconClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    scoreClass: 'border-cyan/20 bg-cyan/10 text-cyan',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_42%)]',
    lineClass: 'from-cyan/70 via-blue/60 to-transparent',
    curveHeights: ['18px', '28px', '24px', '38px', '48px'],
  },
  {
    icon: School,
    title: 'Class XII',
    institution: 'Jawahar Navodaya Vidyalaya, Prayagraj',
    eyebrow: 'Foundation Stage',
    period: 'Higher Secondary',
    scoreLabel: 'Score',
    score: '85.4%',
    summary:
      'Built the academic discipline and learning base that carried forward into engineering and AI-focused work.',
    tags: ['Steady growth', 'Academic base', 'Performance', 'Sports', 'Discipline'],
    iconClass: 'border-violet-400/20 bg-violet-400/10 text-violet-200',
    scoreClass: 'border-violet-400/20 bg-violet-400/10 text-violet-200',
    overlayClass:
      'bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.12),transparent_42%)]',
    lineClass: 'from-violet-300/70 via-pink-300/60 to-transparent',
    curveHeights: ['16px', '22px', '30px', '34px', '42px'],
  },
];

function Education() {
  return (
    <section id="education" className="section-shell">
      <motion.div initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeUp}>
        <span className="section-label">Education</span>
        <h2 className="section-title">
          <span className="accent-text">Academic foundation</span> with a strong performance curve.
        </h2>
        <p className="section-copy">
          Formal training in information technology paired with a project-driven focus on
          modern AI systems, software engineering, and product execution.
        </p>
      </motion.div>

      <motion.div
        variants={staggerFast}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 lg:grid-cols-2"
      >
        {educationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className="group h-full"
            >
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                animate="rest"
                data-mouse-glow
                className="glass-panel relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 sm:p-8"
              >
                <div className={`absolute inset-0 opacity-90 ${item.overlayClass}`} />
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:scale-125" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-gray-400">
                        {item.eyebrow}
                      </p>
                      <div
                        className={`mt-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border shadow-cyan ${item.iconClass}`}
                      >
                        <Icon size={24} />
                      </div>
                    </div>

                    <span className="font-display text-5xl leading-none text-white/10">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-300">{item.institution}</p>
                    </div>

                    <div
                      data-mouse-glow="soft"
                      className={`min-w-[132px] rounded-[1.5rem] border px-4 py-4 text-right backdrop-blur-md ${item.scoreClass}`}
                    >
                      <p className="text-[0.7rem] uppercase tracking-[0.24em] text-gray-400">
                        {item.scoreLabel}
                      </p>
                      <p className="mt-2 text-3xl font-semibold">{item.score}</p>
                      <div className="mt-4 flex items-end justify-end gap-1.5">
                        {item.curveHeights.map((height) => (
                          <span
                            key={`${item.title}-${height}`}
                            className="w-1.5 rounded-full bg-current opacity-35"
                            style={{ height }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    data-mouse-glow="soft"
                    className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-gray-400">
                          Timeline
                        </p>
                        <p className="mt-2 text-base font-medium text-white">{item.period}</p>
                      </div>
                      <div className={`h-px flex-1 bg-gradient-to-r ${item.lineClass}`} />
                    </div>
                    <p className="mt-4 text-sm leading-6 text-gray-300">{item.summary}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Education;
