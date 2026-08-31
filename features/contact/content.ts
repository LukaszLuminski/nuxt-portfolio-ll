import type { ContactContent } from './types'

export const contactContent = {
  eyebrow: 'Contact',
  title: "Let's talk",
  intro:
    "Tell me a little about the project or role, and I'll get back to you as soon as I can.",
  formLabel: 'Send a message',
  linksLabel: 'Elsewhere',
  submitLabel: 'Send message',
  privacyNote: 'Your details will only be used to respond to your enquiry.',
  privacyLinkLabel: 'Read the privacy policy',
  successMessage: 'Thanks, your message has been sent.',
  errorMessage:
    'Something went wrong. Please try again or use one of the links below.',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/lukasz-luminski',
      value: 'linkedin.com/in/lukasz-luminski',
      type: 'linkedin'
    },
    {
      label: 'GitHub',
      href: 'https://github.com/LukaszLuminski',
      value: 'github.com/LukaszLuminski',
      type: 'github'
    }
  ]
} as const satisfies ContactContent
