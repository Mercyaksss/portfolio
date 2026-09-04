import React from 'react'
import TornEdgeTop from '@/app/components/TornEdge/TornEdgeTop'
import ComputersCanvas from '@/app/components/Canvas/Computers'
import './About.scss'

function About() {
  return (
    <section id='about' className='about container'>
        <div className='about-content container-inner'>

            <div className='about-model'>
                <ComputersCanvas/>
            </div>

            <div className='about-text'>
                <p className='role'>Who I Am</p>
                <h2>About Me</h2>
                <p className='description'>
                    I'm a front-end developer who enjoys turning designs into
                    fast, responsive websites people actually enjoy using.
                    I work mainly with React, Next.js and Tailwind CSS, and
                    I care about clean code, thoughtful UI details, and
                    making sure everything works just as well on a phone as
                    it does on a desktop.
                </p>
            </div>

        </div>
    </section>
  )
}

export default About