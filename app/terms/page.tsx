export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <h1 className="text-3xl font-extrabold text-[#0A0F1E] mb-8">Terms of Service</h1>
      <p className="text-slate-500 mb-6">Last updated: April 2026</p>
      
      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">1. Services</h2>
          <p>WFC Solution provides a customer retention platform including QR code opt-in systems, SMS marketing tools, and automated review generation for local businesses.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">2. Payment Terms</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>One-time setup fee: $2,000 CAD (Spring Blitz pricing until June 1, 2026; $3,500 after)</li>
            <li>Monthly subscription: $449 CAD/month, includes 5,000 SMS</li>
            <li>Additional SMS: $0.01 CAD per message</li>
            <li>All fees are in Canadian dollars unless otherwise stated</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">3. Cancellation Policy</h2>
          <p>You may cancel your subscription at any time with 30 days written notice to hello@wfcsolution.com. No long-term contracts. Setup fees are non-refundable.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">4. Data Ownership</h2>
          <p>Your customer database is 100% yours. WFC Solution does not own, sell, or use your customer data for any purpose other than providing the agreed services. You may export your data at any time.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">5. Our Guarantee</h2>
          <p>If you do not capture at least 50 customer contacts in your first 30 days of active use, we will extend your onboarding support at no charge until you do.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">6. Governing Law</h2>
          <p>These terms are governed by the laws of the Province of Quebec, Canada.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold text-[#0A0F1E] mb-3">7. Contact</h2>
          <p><a href="mailto:hello@wfcsolution.com" className="text-[#22C55E]">hello@wfcsolution.com</a> | WFC Solution, Quebec, Canada</p>
        </section>
      </div>
    </div>
  )
}
