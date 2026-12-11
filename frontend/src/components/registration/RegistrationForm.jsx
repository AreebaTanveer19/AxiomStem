import { useState } from 'react'
import { curriculumOptions } from '../../data/siteContent.js'
import { submitRegistration } from '../../lib/registrationApi.js'
import {
  FormField,
  SelectInput,
  TextArea,
  TextInput,
} from '../forms/FormControls.jsx'
import SubjectSelector from './SubjectSelector.jsx'

function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [notice, setNotice] = useState(null)
  const [selectedSubjects, setSelectedSubjects] = useState([])

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const otherSubject = String(formData.get('otherSubject') || '').trim()

    if (selectedSubjects.length === 0) {
      setNotice({ type: 'error', text: 'Please select at least one subject.' })
      return
    }

    if (selectedSubjects.includes('Other') && !otherSubject) {
      setNotice({
        type: 'error',
        text: 'Please tell us which other subject you would like help with.',
      })
      return
    }

    const getValue = (name) => String(formData.get(name) || '').trim()
    const registration = {
      registrantType: getValue('registrantType'),
      name: getValue('name'),
      email: getValue('email'),
      phone: getValue('phone'),
      country: getValue('country'),
      timeZone: getValue('timeZone'),
      level: getValue('level'),
      subjects: selectedSubjects,
      otherSubject,
      preferredSchedule: getValue('preferredSchedule'),
      message: getValue('message'),
    }

    setIsSubmitting(true)
    setNotice(null)

    try {
      await submitRegistration(registration)
      form.reset()
      setSelectedSubjects([])
      setNotice({
        type: 'success',
        text: 'Thanks for reaching out. Your registration has been sent.',
      })
    } catch (error) {
      setNotice({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'We could not send your registration. Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-x-3 gap-y-3 sm:grid-cols-6">
        <FormField
          className="sm:col-span-2"
          label="Registering as"
          required
        >
          <SelectInput defaultValue="" name="registrantType" required>
            <option disabled value="">
              Student / Parent
            </option>
            <option value="Student">Student</option>
            <option value="Parent / Guardian">Parent / Guardian</option>
          </SelectInput>
        </FormField>

        <FormField
          className="sm:col-span-4"
          label="Student or parent full name"
          required
        >
          <TextInput
            autoComplete="name"
            maxLength="100"
            name="name"
            placeholder="Your full name"
            required
          />
        </FormField>

        <FormField className="sm:col-span-3" label="Email address" required>
          <TextInput
            autoComplete="email"
            maxLength="254"
            name="email"
            placeholder="name@example.com"
            required
            type="email"
          />
        </FormField>

        <FormField
          className="sm:col-span-3"
          label={
            <>
              WhatsApp / phone number{' '}
              <span className="font-normal normal-case tracking-normal text-slate-400">
                (optional)
              </span>
            </>
          }
        >
          <TextInput
            autoComplete="tel"
            maxLength="40"
            name="phone"
            placeholder="Include country code"
            type="tel"
          />
        </FormField>

        <FormField className="sm:col-span-3" label="Country" required>
          <TextInput
            autoComplete="country-name"
            maxLength="80"
            name="country"
            placeholder="Your country"
            required
          />
        </FormField>

        <FormField className="sm:col-span-3" label="Time zone" required>
          <TextInput
            maxLength="80"
            name="timeZone"
            placeholder="e.g. Asia/Karachi or UTC+5"
            required
          />
        </FormField>

        <FormField
          className="sm:col-span-6"
          label="Grade / curriculum board"
          required
        >
          <SelectInput defaultValue="" name="level" required>
            <option disabled value="">
              Select curriculum / level
            </option>
            {curriculumOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <SubjectSelector
        onChange={setSelectedSubjects}
        selectedSubjects={selectedSubjects}
      />

      {selectedSubjects.includes('Other') && (
        <FormField label="Which other subject?" required>
          <TextInput
            maxLength="100"
            name="otherSubject"
            placeholder="Subject name"
            required
          />
        </FormField>
      )}

      <FormField label="Preferred days and time window" required>
        <TextInput
          maxLength="250"
          name="preferredSchedule"
          placeholder="e.g. Weekdays after 4 PM local time or Saturday mornings"
          required
        />
      </FormField>

      <FormField
        label={
          <>
            Learning goals, exam dates, or specific topics{' '}
            <span className="font-normal normal-case tracking-normal text-slate-400">
              (optional)
            </span>
          </>
        }
      >
        <TextArea
          maxLength="1200"
          name="message"
          placeholder="Share upcoming exams, topics you find challenging, or questions."
          rows="3"
        />
      </FormField>

      <div aria-live="polite">
        {notice && (
          <p
            className={`rounded-lg px-4 py-3 text-sm ${
              notice.type === 'success'
                ? 'bg-emerald-50 text-emerald-900'
                : 'bg-rose-50 text-rose-900'
            }`}
            role={notice.type === 'error' ? 'alert' : 'status'}
          >
            {notice.text}
          </p>
        )}
      </div>

      <div className="flex flex-col items-stretch gap-2">
        <button
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/15 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Sending registration...' : 'Send registration request'}
          <span aria-hidden="true">➤</span>
        </button>
        <p className="text-[10px] leading-4 text-slate-500">
          Your details are used only to respond to your tutoring enquiry.
        </p>
      </div>
    </form>
  )
}

export default RegistrationForm
