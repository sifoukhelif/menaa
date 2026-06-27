// app/login/page.tsx
import { Suspense } from 'react'
import { LoginForm } from './login-form'

export const metadata = { title: 'تسجيل الدخول' }

function LoginFallback() {
  return (
    <div className="min-h-screen bg-[#08080E] flex items-center justify-center px-4">
      <div className="w-10 h-10 bg-[#C9A84C] rounded-xl flex items-center justify-center text-[#08080E] font-black italic text-xl animate-pulse">D</div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  )
}
