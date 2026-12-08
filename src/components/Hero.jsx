import { motion } from 'framer-motion'
import SplitText from './SplitText'
import ProfilePhoto from './ProfilePhoto'
import Button from './Button'
import { NOT_AVAILABLE, profile } from '../data/content'

const fade = (delay) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-[85vh] max-w-5xl items-center gap-10 px-6 pb-12 pt-28 md:grid-cols-[1.4fr_1fr]">
      <div>
        <h1
          aria-label={`${profile.firstName} ${profile.lastName}`}
          className="font-display text-white"
          style={{ fontSize: 'clamp(2.75rem, 7vw, 5.25rem)' }}
        >
          <SplitText text={profile.firstName} />
          <br />
          <SplitText text={profile.lastName} delay={0.25} className="text-crimson" />
        </h1>

        <motion.p {...fade(0.7)} className="label mt-4">
          Mechatronics & Robotics Engineer
        </motion.p>

        <motion.p {...fade(0.85)} className="mt-8 text-lg text-white">
          {profile.tagline}
        </motion.p>
        <motion.p {...fade(0.95)} className="mt-2 max-w-md text-base">
          {profile.intro}
        </motion.p>

        <motion.div {...fade(1.05)} className="mt-8 flex flex-wrap gap-3">
          <Button to="/projects" variant="solid">Projects</Button>
          <Button href={profile.resume} target="_blank" rel="noreferrer" disabledLabel={NOT_AVAILABLE}>
            Resume
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="mx-auto w-full max-w-xs md:max-w-none"
      >
        <ProfilePhoto className="aspect-[4/5] w-full" />
      </motion.div>
    </section>
  )
}
