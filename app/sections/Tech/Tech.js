import React from 'react'
import BallCanvas from '../../components/Canvas/Ball'
import { technologies } from '@/app/constants'
import './Tech.scss'

function Tech() {
  return (
    <section id='tech' className='tech container'>

        <div className='tech-header container-inner'>
            <p className='role'>My Skills</p>
            <h2>Tech Stack</h2>
        </div>

        <div className='tech-grid container-inner'>
            {technologies.map((technology) => (
                <div key={technology.name} className='tech-item'>
                    <div className='ball-wrapper'>
                        <BallCanvas icon={technology.icon.src}/>
                    </div>
                    <p className='tech-name'>{technology.name}</p>
                </div>
            ))}
        </div>

    </section>
  )
}

export default Tech