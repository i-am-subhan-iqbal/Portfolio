import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-[#0a0a0a]">
      {/* Greetings */}
      <motion.p
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration: 0.5}}
      className="text-cyan-400 text-lg mb-2"
      >
        Hi, I'm 
      </motion.p>
      {/* Name */}

      <motion.h1
      initial={{opacity:0, y:40}}
      animate={{opacity:1, y: 0}}
      transition={{duration:0.6, delay: 0.2}}
      className="text-4xl md:text-6xl font-bold text-white mb-3"
      >
        Subhan Iqbal
      </motion.h1>

      {/* Title.. */}
      <motion.h2 
      initial={{opacity:0, y:40}}
      animate={{opacity:1, y:0}}
      transition={{duration: 0.6, delay:0.4}}     
      >
        Software Engineering Student & Frontend Developer
      </motion.h2>

      {/* Description ..*/}

      <motion.p 
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration:0.6, delay : 0.6}}
      >
        I build responsive and interactive web applications using React and modern web technologies. 
        Focused on clean, efficient and user-friendly interfaces.
      </motion.p>

      {/* Buttons.. */}

      <motion.div
      initial={{opacity:0, y:50}}
      animate={{opacity:1, y:20}}
      transition={{duration:0.6, delay: 0.8}}
      >
        <a href="#projects" className="bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-cyan-300 transition-colors duration-200">
          View Projects
        </a>

        <a href="#contact" className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-full font-semibold, hover:bg-cyan-400 hover:text-black transition-colors duration-200">
          Contact Me
        </a>
      </motion.div>


    </section>
  )
}

export default Hero