'use client'
import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import OfficeCanvas from '../../components/Canvas/Office'
import './Contact.scss'

function Contact() {
  const formRef = useRef()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    // NOTE: these come from your EmailJS dashboard, and must be exposed
    // via NEXT_PUBLIC_ env vars since this runs in the browser ('use client')
    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: 'Mercy',
          from_email: form.email,
          to_email: 'your-email@example.com', // TODO: replace with your real email
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false)
        alert('Thank you. I will get back to you as soon as possible.')
        setForm({ name: '', email: '', message: '' })
      })
      .catch((error) => {
        setLoading(false)
        console.error(error)
        alert('Something went wrong, please try again.')
      })
  }

  return (
    <section id='contact' className='contact container'>
      <div className='contact-content container-inner'>

        <div className='contact-form'>
          <p className='role'>Get In Touch</p>
          <h2>Contact Me</h2>

          <form ref={formRef} onSubmit={handleSubmit}>
            <label>
              <span>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                required
              />
            </label>

            <label>
              <span>Your Email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email?"
                required
              />
            </label>

            <label>
              <span>Your Message</span>
              <textarea
                rows={6}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='What do you want to say?'
                required
              />
            </label>

            <button type='submit' disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className='contact-model'>
          <OfficeCanvas />
        </div>

      </div>
    </section>
  )
}

export default Contact