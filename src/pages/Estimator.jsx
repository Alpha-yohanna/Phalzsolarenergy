import Calculator from '../components/Calculator.jsx'
import { Button, PageHeader, Photo } from '../components/ui.jsx'
import { useSite } from '../lib/useSite.js'

export default function Estimator() {
  const { setChatOpen } = useSite()
  return (
    <>
      <PageHeader title="Solar Load, Surge & Instant Quotation Engine">
        Accounts for Nigerian regional Peak Sun Hours, motor/compressor starting surge, thermostat duty cycles, and 85% LiFePO4 Depth-of-Discharge—generating an itemized official quotation you can download or send straight to WhatsApp.
      </PageHeader>
      <section className="section estimator">
        <div className="container">
          <Calculator />
          <aside className="assistant-note">
            <Photo name="engineering-desk" slot="estimator-desk" alt="Phalz Solar engineering desk" ratio="4 / 3" />
            <div>
              <h2>Prefer chatting?</h2>
              <p>Click “AI Quote &amp; Help” at the bottom right to describe your loads in plain English!</p>
              <Button variant="outline" icon="chat" onClick={() => setChatOpen(true)}>Open AI Quote &amp; Help</Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
