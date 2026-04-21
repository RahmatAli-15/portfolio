import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link } from 'react-scroll';

const navItems = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'];

function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            isScrolled ? 'glass-panel border-white/15 shadow-glow' : 'border border-transparent'
          }`}
        >
          <Link
            to="home"
            spy
            smooth
            duration={600}
            offset={-80}
            className="cursor-pointer font-display text-lg font-semibold tracking-[0.18em] text-white"
          >
            RAHMAT ALI
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item}
                to={item.toLowerCase()}
                spy
                smooth
                duration={600}
                offset={-90}
                activeClass="text-white"
                className="cursor-pointer text-sm text-gray-300 transition hover:text-white"
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.95 }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-cyan/30 hover:shadow-cyan"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="mx-5 rounded-2xl border border-white/10 bg-[#0d1017]/95 p-5 shadow-card backdrop-blur-xl md:hidden"
          >
            <div className="mb-4 flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3">
              <span className="text-sm text-gray-200">Theme</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item}
                  to={item.toLowerCase()}
                  smooth
                  duration={600}
                  offset={-80}
                  onClick={closeMenu}
                  className="cursor-pointer rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-gray-200 transition hover:border-cyan/30 hover:text-white"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
