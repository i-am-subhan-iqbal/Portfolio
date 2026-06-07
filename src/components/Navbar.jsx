import {useState} from "react";
import { motion } from "framer-motion";

// start with easy framer motion syntax ...
const  Navbar = () => {
   const navLinks = ['Home','About','Skills','Projects','Contact']
   const [menuOpen, setMenuOpen] = useState(false);
   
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

         <ul className="hidden md:flex gap-8">
            {navLinks.map((link)=>(
                <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                        {link}
                    </a>
                </li>
            ))}
         </ul>
         {/*menu button...*/}
           <button className="md:hidden text-gray-400 hover:text-cyan-400 text-2xl"
           onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'x' : '☰'}
             </button>

             {/*mobile menu */}
             {menuOpen && (
                <ul className="absolute top-16 left-0 w-full bg-[#0a0a0a] flex flex-col items-center gap-6 py-6 border-b border-gray-800 md:hidden">
                    {navLinks.map((link) => (
                        <li key={link}>
                           <a href={`#${link.toLowerCase()}`}
                            className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                            onClick={() => setMenuOpen(false)}
                        >
                        {link}
                        </a>
                        </li>
                    ))}
                </ul>
             )}



        </motion.nav>
    )
}
export default Navbar;