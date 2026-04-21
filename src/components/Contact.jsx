import { useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion';
import {
  buildGmailComposeUrl,
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_HREF,
} from '../utils/links';

const contactCards = [
  {
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY_NUMBER,
    href: WHATSAPP_HREF,
    icon: Phone,
  },
  {
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: buildGmailComposeUrl({
      to: EMAIL_ADDRESS,
      subject: 'Portfolio Inquiry for Rahmat Ali',
    }),
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/rahmatali2002',
    href: 'https://www.linkedin.com/in/rahmatali2002',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/RahmatAli-15',
    href: 'https://github.com/RahmatAli-15',
    icon: Github,
  },
];

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const messageLines = [
      'Hi Rahmat, I came from your portfolio.',
      form.name ? `Name: ${form.name}` : '',
      form.email ? `Email: ${form.email}` : '',
      form.message ? `Message: ${form.message}` : '',
    ].filter(Boolean);

    window.open(
      buildWhatsAppUrl({
        message: messageLines.join('\n'),
      }),
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <section id="contact" className="section-shell">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        data-mouse-glow
        className="glass-panel rounded-[2.5rem] p-6 sm:p-8 lg:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <motion.span variants={fadeUp} className="section-label">
              Contact
            </motion.span>

            <motion.h2 variants={fadeUp} className="section-title max-w-xl">
              Let&apos;s build something <span className="accent-text">intelligent</span>{' '}
              together.
            </motion.h2>

            <motion.p variants={fadeUp} className="section-copy max-w-lg">
              Open to AI/ML roles, freelance GenAI projects, and research collaborations.
              Whether it&apos;s Agentic AI, LLM APIs, or full-stack AI, I&apos;m interested in
              work that ships real impact.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-300">
                <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" />
                Available for new opportunities
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 grid gap-4">
              {contactCards.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  data-mouse-glow="soft"
                  className="group flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 transition hover:border-cyan/40 hover:shadow-cyan"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm uppercase tracking-[0.18em] text-gray-400">
                      {label}
                    </span>
                    <span className="mt-1 block break-all text-lg text-gray-200 transition group-hover:text-white">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
              {[
                ['GitHub', 'https://github.com/RahmatAli-15', Github],
                ['LinkedIn', 'https://www.linkedin.com/in/rahmatali2002', BriefcaseBusiness],
                [
                  'Email',
                  buildGmailComposeUrl({
                    to: EMAIL_ADDRESS,
                    subject: 'Portfolio Inquiry for Rahmat Ali',
                  }),
                  Mail,
                ],
              ].map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-200 transition hover:-translate-y-1 hover:border-cyan/40 hover:text-white hover:shadow-cyan"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            data-mouse-glow="soft"
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8"
          >
            <div className="grid gap-6">
              <label className="grid gap-3">
                <span className="text-sm uppercase tracking-[0.18em] text-gray-400">Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-cyan/40 focus:bg-white/10"
                />
              </label>

              <label className="grid gap-3">
                <span className="text-sm uppercase tracking-[0.18em] text-gray-400">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-cyan/40 focus:bg-white/10"
                />
              </label>

              <label className="grid gap-3">
                <span className="text-sm uppercase tracking-[0.18em] text-gray-400">
                  What Are You Building?
                </span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell me about your project, role, or idea..."
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-cyan/40 focus:bg-white/10"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-6 py-4 text-base font-semibold text-white shadow-cyan transition hover:scale-[1.02]"
              >
                Send on WhatsApp
                <Send size={18} />
              </button>
            </div>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
