import emailjs from '@emailjs/browser'

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim(),
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim(),
}

export async function submitRegistration(registration) {
  const missingConfiguration = Object.entries(emailJsConfig).some(
    ([, value]) => !value || value.startsWith('your_'),
  )

  if (missingConfiguration) {
    throw new Error(
      'Registration is not configured. Add your EmailJS service ID, template ID, and public key to frontend/.env.local.',
    )
  }

  const templateParams = {
    registrant_type: registration.registrantType,
    name: registration.name,
    email: registration.email,
    phone: registration.phone || 'Not provided',
    country: registration.country,
    time_zone: registration.timeZone,
    level: registration.level,
    subjects: registration.subjects.join(', '),
    other_subject: registration.otherSubject || 'Not provided',
    preferred_schedule: registration.preferredSchedule,
    message: registration.message || 'Not provided',
  }

  try {
    return await emailjs.send(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      templateParams,
      { publicKey: emailJsConfig.publicKey },
    )
  } catch (error) {
    throw new Error(
      error?.text ||
        error?.message ||
        'Your registration could not be sent. Please try again.',
      { cause: error },
    )
  }
}
