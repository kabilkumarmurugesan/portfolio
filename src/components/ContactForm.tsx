import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import { LoaderCircle, SendHorizonal } from 'lucide-react'
import { GlassCard } from './GlassCard'

interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

const defaultValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(defaultValues)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const emailConfig = useMemo(
    () => ({
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }),
    [],
  )

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!emailConfig.serviceId || !emailConfig.templateId || !emailConfig.publicKey) {
      setStatus('error')
      setFeedback('EmailJS is not configured yet. Add the VITE_EMAILJS_* values to your environment file.')
      return
    }

    try {
      setStatus('sending')
      setFeedback('')

      await emailjs.send(emailConfig.serviceId, emailConfig.templateId, { ...values }, {
        publicKey: emailConfig.publicKey,
      })

      setValues(defaultValues)
      setStatus('success')
      setFeedback('Message sent successfully. I will get back to you soon.')
    } catch {
      setStatus('error')
      setFeedback('Unable to send the message right now. Please try again after verifying EmailJS configuration.')
    }
  }

  return (
    <GlassCard className="p-8">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-100">
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border-slate-200 bg-white/80 px-4 py-3 text-slate-950 placeholder:text-slate-400 focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
              placeholder="Your name"
            />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-100">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border-slate-200 bg-white/80 px-4 py-3 text-slate-950 placeholder:text-slate-400 focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
              placeholder="you@example.com"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-100">
          <span>Subject</span>
          <input
            type="text"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border-slate-200 bg-white/80 px-4 py-3 text-slate-950 placeholder:text-slate-400 focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
            placeholder="Project discussion"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-100">
          <span>Message</span>
          <textarea
            name="message"
            value={values.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full rounded-2xl border-slate-200 bg-white/80 px-4 py-3 text-slate-950 placeholder:text-slate-400 focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
            placeholder="Tell me about your product, team, or the frontend challenge you need solved."
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className={`text-sm ${status === 'error' ? 'text-rose-500' : 'text-slate-500 dark:text-slate-300'}`}>{feedback}</p>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-slate-950"
          >
            {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <SendHorizonal className="h-4 w-4" />}
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </GlassCard>
  )
}