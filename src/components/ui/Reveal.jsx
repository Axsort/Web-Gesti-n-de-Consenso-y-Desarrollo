import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: .8, ease: [.16, 1, .3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}