import { motion } from 'framer-motion'

export default function SectionHeading({ children }) {
  return (
    <motion.h2
      className="font-display mb-10 text-3xl text-white sm:text-4xl"
      initial={{ opacity: 0, filter: 'blur(16px)', y: 24 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.h2>
  )
}
