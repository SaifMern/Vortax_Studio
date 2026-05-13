import { Mail, Sparkles, UserRound } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import { company, seoPages, teamMembers } from '../data/siteData'

const TeamImage = ({ src, alt }) => (
  <div className="relative h-72 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-slate-100 to-orange-50">
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={(e) => {
        e.currentTarget.style.display = 'none'
        e.currentTarget.nextElementSibling.style.display = 'flex'
      }}
    />
    <div className="absolute inset-0 hidden items-center justify-center text-brand-orange">
      <UserRound size={76} />
    </div>
  </div>
)

const Team = () => (
  <>
    <SEO {...seoPages.team} />

    <section className="relative overflow-hidden bg-brand-dark pt-32 text-white sm:pt-40">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-[#171f2d] to-brand-orange/80" />
      <div className="absolute inset-0 opacity-20 bg-hero-grid bg-[length:48px_48px]" />
      <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="container-custom relative pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-fadeUp inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[.18em] text-brand-orange backdrop-blur">
            <Sparkles size={16} /> Our Team
          </div>

          <h1 className="mt-6 max-w-4xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
 Meet Our Team
</h1>

          <p
            className="mx-auto mt-5 max-w-3xl animate-fadeUp text-base leading-8 text-slate-200 sm:text-lg"
            style={{ animationDelay: '0.24s' }}
          >
            VortaxStudio is built by a compact professional team that can plan,
            design, develop, test, deploy and support digital products.
          </p>
        </div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Team Members"
          title="Three specialists, one mission"
          text="Replace the placeholder images with your real team images in public/images/team-1.jpg, team-2.jpg and team-3.jpg."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="rounded-[2rem] bg-white p-4 shadow-soft transition hover:-translate-y-2 hover:shadow-card"
            >
              <TeamImage src={member.image} alt={member.name} />

              <div className="p-4">
                <h3 className="text-xl font-extrabold text-brand-dark">
                  {member.name}
                </h3>

                <p className="mt-1 text-sm font-bold text-brand-orange">
                  {member.role}
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-slate-50">
     
    </section>

    <CTA />
  </>
)

export default Team