import { motion } from "framer-motion"

import{FaReact, FaNodeJs, FaJava, FaFigma, FaGitAlt, FaLinux} from "react-icons/fa"
import { SiJavascript, SiCplusplus, SiMongodb, SiMysql, SiExpress, SiTailwindcss } from "react-icons/si"
const Skills=()=>{
   const skills = [
    {name:"React", icon: <FaReact />, color:"text-cyan-400"},
    {name:"Javascript", icon: <SiJavascript/>, color:"text-yellow-400"},
    {name:"Node.js", icon: <FaNodeJs/>, color: "text-green-400"},
    {name:"Express.js", icon: <SiExpress/>, color:"text-gray-400"},
    {name:"Mongodb", icon: <SiMongodb/>, color:"text-green-500"},
    {name:"MySQL", icon:<SiMysql/>, color:"text-blue-400"},
    {name:"Java", icon:<FaJava/>, color:"text-red-400"},
    {name:"C++", icon:<SiCplusplus/>, color:"text-blue-500"},
    {name:"Tailwindcss", icon:<SiTailwindcss/>, color:"text-cyan-300"},
    {name:"Figma", icon:<FaFigma/>, color:"text-purple-400"},
    {name:"Git", icon:<FaGitAlt/>, color:"text-orange-400"},
    {name:"Linux", icon:<FaLinux/>, color:"text-white"},
   ]
    return(
        <section id="skills" className="min-h-screen flex items-center px-6 md:px-20 py-20 bg-[#0f0f0f]">
            <div className="w-full max-w-6xl mx-auto">
               <motion.h2
                 initial={{ opacity:0, y: 30 }}
                 whileInView={{ opacity:1, y: 0 }}
                 transition={{ duration: 0.6 }}
                 viewport = {{once:true}}
                 className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
               >
                My <span className="text-cyan-400">Skills</span>
               </motion.h2>
               
            <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
                {skills.map((skill,index)=>(
                    <motion.div
                    key={skill.name}
                    initial={{opacity:0, y:30}}
                    whileInView = {{opacity:1, y:0}}
                    transition={{ duration:0.4, delay: index*0.1 }}
                    viewport={{once:true}}
                    className="flex flex-col items-center gap-2 cursor-pointer group"
                    >
                        <span className={`text-5xl ${skill.color} group-hover:scale-125 transition-transform duration-200`}>
                            {skill.icon}
                        </span>

                        <p className="text-gray-400 text-sm text-center">{skill.name}</p>
                    </motion.div>
                ))}
            </div>

            </div>
        </section>
    )
}
export default Skills