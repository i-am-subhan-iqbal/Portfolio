import { motion } from "framer-motion"
import Me from "../assets/Me_v3.png"
const About = () =>{
    return(
        <section id="about" className="min-h-screen flex items-center px-6 md:px-20 py-20 bg-[#0a0a0a]">

            <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl mx-auto">
                  
                 <motion.div
                    initial={{ opacity:0, x:-50 }}
                    animate={{ opacity:1, x:0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{  once:true }}
                    className="w-60 h-80 rounded-full overflow-hidden border-4 border-cyan-400flex-shrink-0"
                 >
                    <img src={Me} alt="Subhan Iqbal" className="w-full h-full object-cover" />
                    </motion.div>

                    <motion.div
                    initial={{opacity:0, x: 50}}
                    whileInView={{opacity:1, x:0}}
                    transition={{duration:0.9, delay:0.2}}
                    viewport={{once:true}}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
                            About<span className=""></span>
                        </h2>

                        <p className="text-gray-400 mb-4 leading-relaxed">
                           I am a Software Engineering Student at University of Central Punjab, Lahore. 
            I am passionate about frontend development and building clean, responsive web applications. 
                        </p>
                          <p className="text-grey-400 mb-6 leading-relaxed">
                            I have hands-on experience with React, JavaScript, and modern web technologies. 
            I have already deployed real-world projects including a live business website.
                          </p>

                          <div className="grid grid-cols-2 gap-6">
                              <div>
                                <h3 className="text-cyan-400 font-semibold mb-2"> Languages</h3>
                                <ul className="text-grey-400 space-y-1">
                                    <li>C,C++,Java</li>
                                    <li>JavaScript</li>
                                    <li>HTML, CSS</li>
                                </ul>
                              </div>

                              <div>
                                <h3 className="text-cyan-400 font-semibold mb-2 "> Frameworks</h3>
                                <ul className="text-grey-400 space-y-1">
                                    <li>React</li>
                                    <li>React Native</li>
                                    <li>Node.js, Express.js</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-cyan-400 font-semibold mb-2">Databases</h3>
                                <ul className="text-grey-400 space-y-1">
                                    <li>MongoDB</li>
                                    <li>MySQL</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-cyan-400 font-semibold mb-2">Tools</h3>
                                <ul className="text-grey-400 space-y-1">
                                    <li>Figma</li>
                                    <li>Git & Github</li>
                                    <li>Intellij Idea</li>
                                    <li>Eclipse, VS Code</li>
                                    <li>Linux (Ubuntu)</li>
  
                                </ul>
                            </div>
                          </div>
                    </motion.div>


            </div>

        </section>
    )
}
export default About