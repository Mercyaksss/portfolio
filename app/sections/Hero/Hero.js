import React from 'react'
import './Hero.scss'
import Image from 'next/image'
import Link from 'next/link'
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

function Hero() {
  return (
    <section className='hero container'>

      <div className='bg-text'>
        <div className='overlay'/>
        <h1>Developer</h1>
      </div>

      <div className='hero-content container'>
        <div className='text'>
          <span>Hello, I'm</span>
          <h2>MERCY YAKUBU</h2>
          <p className='role'>Front-End Developer</p>
          <p className='description'>I build responsive, user-friendly business websites and landing pages with React, Next.js and Tailwind CSS — turning ideas and designs into polished web experiences that work on mobile, tablet and desktop.</p>
          
          <div className='hero-btn'>
              <Link href='https://github.com/Mercyaksss'>
                  <FaGithub />
                  <p>Github</p>
              </Link>
              <Link href='https://www.linkedin.com/authwall?trk=bf&trkInfo=AQGM_ng6oPL8IAAAAaAPmc2IjxxH6x-8mJ3rA5AcQUdqd6s_vmLJfsdEEE4i57Mb2klD6POdr01A9MueK9sS42bRi1RdlzklEliFZciIww2_34bF3QYUD8R6p5R5X7fi7Fo-cK8=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fmercy-yakubu-92b159196%3Futm_source%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dmember_android'>
                  <FaLinkedinIn />
                  <p>Linkedin</p>
              </Link>
          </div>
        </div>

        <div className='img-wrapper'>
          <Image
            src='/images/professionalPhoto.png'
            fill
            alt='hero image'
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
        

    </section>
  )
}

export default Hero
