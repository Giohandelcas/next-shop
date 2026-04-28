'use server'

import { signIn } from '@/auth'
import { AuthError } from 'next-auth'

export async function loginAction(_prev: string | null, formData: FormData) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/admin',
    })
  } catch (e) {
    if (e instanceof AuthError) {
      return 'Credenciales incorrectas'
    }
    throw e
  }
  return null
}
