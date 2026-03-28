import { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import SubmissionModal from './SubmissionModal'
import '../styles/ContactForm.css'

type ContactValues = {
  sender: string
  message: string
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState<ContactValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>()

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setSubmitted(data)
    reset()
  }

  return (
    <section className="contact-form-section">
      <h2 className="contact-form-heading">Send a Message</h2>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="sender" className="form-label">Sender Name</label>
          <input
            id="sender"
            type="text"
            className={`form-input${errors.sender ? ' form-input--error' : ''}`}
            placeholder="Your name"
            {...register('sender', { required: 'Sender name is required' })}
          />
          {errors.sender && (
            <span className="form-error">{errors.sender.message}</span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea
            id="message"
            className={`form-textarea${errors.message ? ' form-input--error' : ''}`}
            placeholder="Your message..."
            rows={5}
            {...register('message', {
              required: 'Message is required',
              minLength: { value: 10, message: 'Message must be at least 10 characters' },
            })}
          />
          {errors.message && (
            <span className="form-error">{errors.message.message}</span>
          )}
        </div>
        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>

      {submitted && (
        <SubmissionModal
          sender={submitted.sender}
          message={submitted.message}
          onClose={() => setSubmitted(null)}
        />
      )}
    </section>
  )
}
