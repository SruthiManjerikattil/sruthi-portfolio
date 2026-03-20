import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const About = () => {
  return (
    <motion.div id='about' className='w-full px-[12%] py-10 scroll-mt-20'
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}>
      <motion.h4 
      initial={{opacity:0, y:-20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, delay:0.3}}
      className='text-center mb-2 text-lg font-ovo'>Introduction</motion.h4>
      <motion.h2 
      initial={{opacity:0, y:-20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, delay:0.5}}
      className='text-center text-5xl font-ovo'>About Me</motion.h2>
      <motion.div 
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:0.8}}
      className='flex w-full flex-col lg:flex-row items-center gap-20 my-20'>
        <motion.div
        initial={{opacity:0, scale:0.9}}
        whileInView={{opacity:1, scale:1}}
        transition={{duration:0.6}}
        className='w-64 sm:w-80 rounded-3xl max-w-none'>
            <Image src={assets.image1} alt='' className='w-fullrounded-3xl'/>
        </motion.div>
        <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.6, delay:0.8}}
        className='flex-1'>
            <p className='mb-10 max-w-2xl font-ovo'>
                I'm a Frontend Developer & IoT Systems Designer based in Germany, currently in my final semester of a Master's in IoT & Smart System Designs at Westsächsische Hochschule Zwickau. With 2 years of professional experience at Edstem Technologies, I've built 20+ user-facing features, optimised 40+ React components, and developed 50+ responsive UI components — always focused on clean, maintainable code and a great user experience.
                Beyond the web, I work with ESP32 microcontrollers, MQTT, Home Assistant and real-time data pipelines to build smart, connected systems. I'm passionate about bridging the gap between intuitive frontends and intelligent embedded hardware.
            </p>
            <motion.ul 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{duration:0.8, delay:1}}
            className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                {infoList.map(({icon, iconDark, title, description}, index)=>(
                    <motion.li
                    whileInView={{opacity:1, y:0}}
                    className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-[#e0c5d8] hover:-translate-y-1 duration-500 shadow-light hover:shadow-dark transition-shadow duration-300'
                    key={index}>
                        <Image src={icon} alt={title} className='w-7 mt-3'/>
                        <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                        <p className='text-gray-600 text-sm'>{description}</p>
                    </motion.li>
                ))}
            </motion.ul>
            <h4 className='my-6 text-gray-700 font-ovo'>Tools I use</h4>
            <ul className='flex items-center gap-3 sm:gap-5'>
              {toolsData.map((tool,index)=>(
                <li className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500' key={index}>
                  <Image src={tool} alt="" className='w-5 sm:w-7'/>
                </li>
              ))}
            </ul>

        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About
