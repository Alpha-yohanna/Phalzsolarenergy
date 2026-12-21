import ChatAssistant from './components/ChatAssistant.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import PaymentModal from './components/PaymentModal.jsx'
import QuoteModal from './components/QuoteModal.jsx'
import SiteProvider from './components/SiteProvider.jsx'

export default function App({ route: { path, Page } }) {
  return (
    <SiteProvider>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1}><Page /></main>
      <Footer />
      <ChatAssistant />
      <QuoteModal />
      <PaymentModal />
    </SiteProvider>
  )
}
