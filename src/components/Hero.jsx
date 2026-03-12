import { motion } from "framer-motion"
import ParticlesBackground from "./ParticlesBackground"

export default function Hero() {
  return (
    <section className="relative text-center py-32 bg-gray-900 text-white overflow-hidden">

      {/* Particle Background */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-6"
      >
        Hi, I'm Honnesh 👋
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xl text-gray-400 mb-8"
      >
        Python Developer | AI Enthusiast | FastAPI Developer
      </motion.p>

      <motion.a
        href="/resume.pdf"
        download
        whileHover={{ scale: 1.1 }}
        className="bg-blue-500 px-6 py-3 rounded-lg"
      >
        Download Resume
      </motion.a>

    </section>
  )
}