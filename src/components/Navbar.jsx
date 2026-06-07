import { motion } from "framer-motion";

// start with easy framer motion syntax ...
const  Navbar = () => {
   const navLinks = ['Home','About','Skills','Projects','Contact']
    return (
        <motion.nav
        initial={{opacity:0, y:-50}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6}}
        className="fixed top-0 w-full z-50 bg-[#0a0a0a] px-8 py-4 flex justify-between items-center border-b border-gray-800"
        >
         <a href="#home" className="text-xl font-bold text-white">
            Subhan<span className=" text-cyan-400">.</span>
         </a>

         <ul className="flex gap-8">
            {navLinks.map((link)=>(
                <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                        {link}
                    </a>
                </li>
            ))}
         </ul>
        </motion.nav>
    )
}
export default Navbar;