import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Icon from './components/Icon.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Process from './pages/Process.jsx'
import Testimonials from './pages/Testimonials.jsx'
import FAQ from './pages/FAQ.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Contact from './pages/Contact.jsx'
import ServicePage from './pages/ServicePage.jsx'
import PolicyPage from './pages/PolicyPage.jsx'
import { company } from './data/site.js'
import { contentVersion, onContentChange } from './data/content.js'

// Loaded only when someone opens /admin, so visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

const titles = {
  '/': 'Trimplin | Academic Writing, Journal Publication, Design & IT — Kolkata',
  '/about': 'About Us | Trimplin',
  '/services': 'Our Services | Trimplin',
  '/process': 'Our Process | Trimplin',
  '/testimonials': 'Testimonials | Trimplin',
  '/faq': 'FAQ | Trimplin',
  '/blog': 'Blog | Trimplin',
  '/contacts': 'Contact Us | Trimplin',
  '/academic-writing-services-kolkata': 'Academic Writing Services in Kolkata | Trimplin',
  '/journal-publication-readiness-kolkata': 'Journal Publication Readiness in Kolkata | Trimplin',
  '/graphics-designing-kolkata': 'Graphics Designing in Kolkata | Trimplin',
  '/it-development-services-kolkata': 'IT & Development Services in Kolkata | Trimplin',
  '/privacy_policy': 'Privacy Policy | Trimplin',
  '/terms_and_conditions': 'Terms & Conditions | Trimplin',
  '/payment_policy': 'Payment Policy | Trimplin',
  '/refund_and_cancellation_policy': 'Refund & Cancellation Policy | Trimplin',
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!pathname.startsWith('/blog/')) document.title = titles[pathname] || 'Trimplin'
    if (hash) {
      const el = document.querySelector(hash)
      if (el) return el.scrollIntoView({ behavior: 'smooth' })
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export function NotFound() {
  return (
    <section className="section notfound">
      <div className="container center">
        <div className="nf-code">404</div>
        <h1>This branch hasn’t grown yet.</h1>
        <p className="lead">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn btn-primary">Back to Home <Icon name="arrow" size={16} /></Link>
      </div>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useSyncExternalStore(onContentChange, contentVersion) // re-render when saved edits arrive
  if (/^\/admin(\/|$)/.test(pathname)) {
    return <Suspense fallback={null}><AdminApp /></Suspense>
  }
  return (
    <>
      <ScrollManager />
      <div className="bg-noise" aria-hidden="true" />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/process" element={<Process />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost notFound={<NotFound />} />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/academic-writing-services-kolkata" element={<ServicePage key="a" id="academic" />} />
          <Route path="/journal-publication-readiness-kolkata" element={<ServicePage key="j" id="journal" />} />
          <Route path="/graphics-designing-kolkata" element={<ServicePage key="g" id="design" />} />
          <Route path="/it-development-services-kolkata" element={<ServicePage key="i" id="it" />} />
          <Route path="/privacy_policy" element={<PolicyPage key="p" id="privacy" />} />
          <Route path="/terms_and_conditions" element={<PolicyPage key="t" id="terms" />} />
          <Route path="/payment_policy" element={<PolicyPage key="pay" id="payment" />} />
          <Route path="/refund_and_cancellation_policy" element={<PolicyPage key="r" id="refund" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a className="wa-float" href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" size={26} />
      </a>
    </>
  )
}
