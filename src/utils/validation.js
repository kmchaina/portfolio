import { z } from 'zod'

// Contact form validation schema
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must not exceed 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must not exceed 1000 characters'),
})

// Validate environment variables
export const validateEnvVars = () => {
  const requiredVars = {
    VITE_APP_EMAILJS_SERVICE_ID: import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
    VITE_APP_EMAILJS_TEMPLATE_ID: import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
    VITE_APP_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
  }

  const missing = Object.entries(requiredVars)
    .filter(([_, value]) => !value || value.trim() === '')
    .map(([key]) => key)

  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing.join(', '))
    return false
  }

  return true
}

