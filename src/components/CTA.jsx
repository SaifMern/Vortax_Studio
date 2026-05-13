import { ArrowRight, Mail, Phone } from 'lucide-react'
import { company } from '../data/siteData'

const CTA = () => (
  <section className="bg-white py-8">
    <div className="container-custom">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-dark p-8 text-white shadow-card sm:p-10 lg:p-14">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            
           <h3 className="max-w-5xl whitespace-nowrap text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
  Ready to build a professional digital product?
</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Share your idea, website, app, business workflow, or automation need. We will help you plan and build it professionally.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={`mailto:${company.email}`} className="btn-primary bg-brand-orange">Email Us <Mail size={18} /></a>
            <a href={`tel:${company.phone}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-brand-dark">Call Now <Phone size={18} /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
)
export default CTA
