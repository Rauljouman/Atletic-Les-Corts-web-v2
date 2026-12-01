import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Send, Mail } from 'lucide-react'
import { club } from '../../data/club'
import ContactPrivacyNotice from './ContactPrivacyNotice'

import type {
  ContactFormData,
  ContactFormErrors,
} from '../../types/contact'

const initialForm: ContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  privacyAccepted: false,
}

const subjects = [
  'Informació general',
  'Inscripcions i proves',
  'Informació sobre els equips',
  'Patrocinis i col·laboracions',
  'Altres consultes',
]

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)

  const [errors, setErrors] =
    useState<ContactFormErrors>({})

  const [prepared, setPrepared] = useState(false)

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) {
    setForm(prev => ({
      ...prev,
      [field]: value,
    }))

    setErrors(prev => ({
      ...prev,
      [field]: undefined,
    }))

    setPrepared(false)
  }

  function validateForm() {
    const newErrors: ContactFormErrors = {}

    if (!form.firstName.trim()) {
      newErrors.firstName = 'Introdueix el teu nom.'
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = 'Introdueix els teus cognoms.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Introdueix un correu electrònic vàlid.'
    }

    if (!form.subject) {
      newErrors.subject = 'Selecciona el motiu de la consulta.'
    }

    if (form.message.trim().length < 10) {
      newErrors.message =
        'El missatge ha de tenir almenys 10 caràcters.'
    }

    if (!form.privacyAccepted) {
      newErrors.privacyAccepted =
        'Confirma que has llegit la política de privacitat.'
    }

    return newErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateForm()

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const body = [
      `Nom: ${form.firstName} ${form.lastName}`,
      `Correu electrònic: ${form.email}`,
      `Telèfon: ${form.phone || 'No indicat'}`,
      '',
      'Missatge:',
      form.message,
    ].join('\n')

    const mailto = `mailto:${club.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto

    setPrepared(true)
  }

  function inputClass(field: keyof ContactFormData) {
    return `w-full rounded-lg border bg-white px-4 py-3
      text-base outline-none transition-colors focus:ring-2
      focus:ring-primary/20 ${
        errors[field]
          ? 'border-red-500'
          : 'border-border focus:border-primary'
      }`
  }

  return (
    <article className="rounded-xl border border-border bg-white p-6 md:p-8 lg:p-10">

      <h2 className="mb-3 text-4xl uppercase">
        Envia'ns un missatge
      </h2>

      <p className="mb-8 text-lg text-muted">
        Omple el formulari per preparar la teva consulta.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6"
      >

        {/* Nom i cognoms */}
        <div className="grid gap-5 sm:grid-cols-2">

          <div>
            <label
              htmlFor="firstName"
              className="mb-2 block font-semibold"
            >
              Nom *
            </label>

            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              value={form.firstName}
              onChange={e =>
                updateField('firstName', e.target.value)
              }
              placeholder="El teu nom"
              maxLength={80}
              required
              aria-invalid={Boolean(errors.firstName)}
              className={inputClass('firstName')}
            />

            {errors.firstName && (
              <p className="mt-2 text-sm text-red-600">
                {errors.firstName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-2 block font-semibold"
            >
              Cognoms *
            </label>

            <input
              id="lastName"
              type="text"
              autoComplete="family-name"
              value={form.lastName}
              onChange={e =>
                updateField('lastName', e.target.value)
              }
              placeholder="Els teus cognoms"
              maxLength={120}
              required
              aria-invalid={Boolean(errors.lastName)}
              className={inputClass('lastName')}
            />

            {errors.lastName && (
              <p className="mt-2 text-sm text-red-600">
                {errors.lastName}
              </p>
            )}
          </div>

        </div>

        {/* Correu i telèfon */}
        <div className="grid gap-5 sm:grid-cols-2">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-semibold"
            >
              Correu electrònic *
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={e =>
                updateField('email', e.target.value)
              }
              placeholder="exemple@correu.cat"
              maxLength={254}
              required
              aria-invalid={Boolean(errors.email)}
              className={inputClass('email')}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block font-semibold"
            >
              Telèfon (opcional)
            </label>

            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={e =>
                updateField('phone', e.target.value)
              }
              placeholder="600 000 000"
              maxLength={25}
              className={inputClass('phone')}
            />
          </div>

        </div>

        {/* Motiu */}
        <div>
          <label
            htmlFor="subject"
            className="mb-2 block font-semibold"
          >
            Motiu de la consulta *
          </label>

          <select
            id="subject"
            value={form.subject}
            onChange={e =>
              updateField('subject', e.target.value)
            }
            required
            aria-invalid={Boolean(errors.subject)}
            className={inputClass('subject')}
          >
            <option value="">
              Selecciona una opció
            </option>

            {subjects.map(subject => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

          {errors.subject && (
            <p className="mt-2 text-sm text-red-600">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Missatge */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-semibold"
          >
            Missatge *
          </label>

          <textarea
            id="message"
            value={form.message}
            onChange={e =>
              updateField('message', e.target.value)
            }
            placeholder="Explica'ns com et podem ajudar..."
            rows={6}
            maxLength={1500}
            required
            aria-invalid={Boolean(errors.message)}
            className={`${inputClass('message')} resize-y`}
          />

          <div className="mt-2 flex justify-between gap-3">

            <span className="text-sm text-red-600">
              {errors.message}
            </span>

            <span className="shrink-0 text-sm text-muted">
              {form.message.length}/1500
            </span>

          </div>
        </div>

        <ContactPrivacyNotice />

        {/* Privacitat */}
        <div>
          <div className="flex items-start gap-3">

            <input
              id="privacy"
              type="checkbox"
              checked={form.privacyAccepted}
              onChange={e =>
                updateField(
                  'privacyAccepted',
                  e.target.checked
                )
              }
              required
              aria-invalid={Boolean(errors.privacyAccepted)}
              className="mt-1 h-5 w-5 shrink-0 accent-primary"
            />

            <label
              htmlFor="privacy"
              className="text-sm leading-relaxed text-muted"
            >
              He llegit la{' '}
              <Link
                to="/privacitat"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-dark underline"
              >
                política de privacitat
              </Link>
              {' '}del club.
            </label>

          </div>

          {errors.privacyAccepted && (
            <p className="mt-2 text-sm text-red-600">
              {errors.privacyAccepted}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 text-lg font-bold text-secondary transition-colors hover:bg-primary-dark"
        >
          Preparar correu
          <Send size={21} />
        </button>

        {prepared && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-lg bg-primary-soft p-4 text-secondary"
          >
            <Mail size={24} className="shrink-0 text-primary-dark" />

            <p>
              La consulta està preparada. Envia-la des del
              teu programa de correu electrònic.
            </p>
          </div>
        )}

        <p className="text-center text-sm text-muted">
          * Camps obligatoris. El formulari obre el teu
          programa de correu electrònic.
        </p>

      </form>
    </article>
  )
}