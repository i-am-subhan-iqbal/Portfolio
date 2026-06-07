import {motion} from "framer-motion"
import {FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaWhatsapp} from "react-icons/fa"

const Contact = ()=>{

    const contacts = [
        {name:"Email", icon:<FaEnvelope/>, value:"ranasubhaniqbal@gmail.com", link:"mailto:ranasubhaniqbal@gmail.com"},
        {name:"Phone", icon:<FaPhone/>, value:"+92 325 1120099", link:"tel:+923251120099"},
        {name:"WhatsApp", icon:<FaWhatsapp/>, value:"+92 325 1120099", link:"https://wa.me/923251120099"},
        {name:"GitHub", icon:<FaGithub/>, value:"i-am-subhan-iqbal", link:"https://github.com/i-am-subhan-iqbal"},
        {name:"LinkedIn" , icon:<FaLinkedin/> , value:"rana-subhan-iqbal", link:"https://linkedin.com/in/rana-subhan-iqbal"},
    ]
    return(
        <section id="contact" className="min-h-screen flex items-center px-6 md:px-20 py-20 bg-[#0f0f0f]">
            <div className="w-full max-w-3xl mx-auto">
                {/*Section titles..*/}
                <motion.h2 
                initial={{opacity:0,y:30}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.6}}
                viewport={{once:true}}
                
                className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
                  Contact <span className="text-cyan-400">Me</span>
                </motion.h2>
                <motion.p
                initial={{opacity:0}}
                whileInView={{opacity:1}}
                transition={{duration:0.6, delay :0.2}}
                viewport={{once:true}}
                className="text-gray-400 text-center mb-12"
                >
                    Feel free to reach out - I am always open to new opportunites!
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {contacts.map((contact, index)=>(
                        <motion.a
                        key={contact.name} href={contact.link} target="_blank"
                        rel = "noreferrer"
                        initial={{opacity:0, y:30}}
                        whileInView={{opacity:1, y:0}}
                        transition={{duration:0.4, delay:index * 0.1}}
                        viewport={{once:true}}
                        className="flex items-center gap-4 bg-[#111111] border border-gray-800 rounded-2xl p-5 hover:border-cyan-400 transition-colors duration-300 group">

                            {/*icons..*/}
                            <span className="text-3xl text-cyan-400 group-hover:scale-110 transition-transform duration-200">
                                {contact.icon}
                            </span>
                            <div>
                                <p className="text-white font-semibold">{contact.name}</p>
                                <p className="text-gray-400 text-sm">{contact.value}</p>
                            </div>
                        </motion.a>
                    ))}
                </div>

            </div>
        </section>
    )

}
export default Contact