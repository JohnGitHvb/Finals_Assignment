import Header from '../components/Header'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import '../styles/Contact.css'

export default function Contact() {
  return (
    <div className="page contact-page">
      <Header
        title="Contact Me"
        subtitle="Have a question or want to work together? Let's talk."
      />
      <ContactForm />
      <Footer />
    </div>
  )
}
