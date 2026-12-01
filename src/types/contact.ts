export interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  subject: string
  message: string
  privacyAccepted: boolean
}

export type ContactFormErrors = Partial<
  Record<keyof ContactFormData, string>
>