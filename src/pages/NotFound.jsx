import { Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="page-header not-found">
      <div className="container">
        <h1>We could not find that page</h1>
        <p className="lead">It may have moved. Try our services, or contact us and we will point you in the right direction.</p>
        <div className="button-row"><Button href="/services">View our services</Button><Button href="/contact" variant="outline">Contact us</Button></div>
      </div>
    </section>
  )
}
