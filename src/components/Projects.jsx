import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt} from "react-icons/fa"

const Projects = () => {
    const projects = [
        {
            title:"Iqbal Hydraulics",
            description:"A business webite for hydraulic workshop in Kuwait. Feature a work gallery, spare parts showcase, feedback form, contact info, and team member cards.",
            technologies:["HTML","CSS","JavaScript"],
            github:"https://github.com/i-am-subhan-iqbal/iqbal-hydraulics",
            live:"https://iqbalhydraulics.page.gd", 
        },
        {
            title:"Coming Soon",
            description:"More projects will be added here soon.",
            technologies:[],
            github:"",
            live:"",
        },
    ]

    return(
        <section id="projects" className="min-h-screen flex items-center px-6 md:px-20 py-20 bg-[#0a0a0a]">
            <div className="w-full max-w-6xl mx-auto">
                <motion.h2
                initial={{opacity:0, y: 30}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.6}}
                viewport={{once:true}}
                className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
                    My <span className="text-cyan-400">Projects</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project,index)=>(
                        <motion.div
                        initial={{opacity:0, y:30}}
                        whileInView={{opacity:1, y:0}}
                        transition={{duration:0.5, delay : index*0.2}}
                        viewport={{once:true}}
                        className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-cyan-400 transition-colors duration-300"
                        >
                            <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                            <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.technologies.map((tech)=>(
                                    <span key={tech} className = " bg-cyan-400/10 text-cyan-400 text-xs px-3 py-1 rounded-full">
                                        {tech}
                                    </span>
                                ))}

                            </div>

                            {/*links..*/}

                            <div className="flex gap-4">
                                {project.github && (
                                    <a href = {project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm">
                                        <FaGithub /> GitHub
                                    </a>
                                )}
                                {project.live && (
                                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm">
                                        <FaExternalLinkAlt/> Live Site
                                    </a>
                                )}

                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
export default Projects