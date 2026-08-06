import { Mail, MapPin, MessagesSquare, PhoneCall } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { SocialLinks } from '../components/SocialLinks'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact | Kabil Kumar"
        description="Get in touch with Kabil Kumar for frontend development roles, React projects, and collaboration opportunities."
      />

      <PageShell
        eyebrow="Contact"
        title="Let’s build a frontend experience that feels premium, fast, and product-ready."
        description="If you are hiring, launching a product, or refining an existing React platform, send over the context and I can help shape the frontend direction."
        aside={
          <GlassCard className="border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Response</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Available for frontend, UI engineering, and full stack opportunities.
            </p>
          </GlassCard>
        }
      >
        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            {[
              { label: 'Email', value: 'kabilkumarmurugesan1999@gmail.com', href: 'mailto:kabilkumarmurugesan1999@gmail.com', icon: Mail },
              { label: 'Location', value: 'Chennai', icon: MapPin },
              { label: 'Availability', value: 'Open to frontend and UI engineering roles', icon: MessagesSquare },
              { label: 'Call', value: '9344255887', href: 'tel:9344255887', icon: PhoneCall },
            ].map(({ label, value, href, icon: Icon }) => (
              <GlassCard key={label} className="border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-500">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="mt-3 inline-block break-all font-display text-xl font-semibold text-slate-950 transition hover:text-sky-500 dark:text-white dark:hover:text-sky-300"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-3 font-display text-xl font-semibold text-slate-950 dark:text-white">{value}</p>
                )}
              </GlassCard>
            ))}
            <GlassCard className="border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Social</p>
              <div className="mt-4">
                <SocialLinks />
              </div>
            </GlassCard>
            <GlassCard className="border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Location Snapshot</p>
              <div className="mt-4 rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_32%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(17,24,39,0.85))] p-6">
                <p className="font-display text-2xl text-white">Chennai, Tamil Nadu</p>
                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
                  Google Map placeholder area for office, collaboration, or remote-friendly location context.
                </p>
                <div className="mt-6 h-40 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.18),rgba(168,85,247,0.16),rgba(15,23,42,0.9))]" />
              </div>
            </GlassCard>
          </div>

          <ContactForm />
        </div>
      </PageShell>
    </>
  )
}