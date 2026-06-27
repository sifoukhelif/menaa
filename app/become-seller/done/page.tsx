// app/become-seller/done/page.tsx
'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getBrowserClient } from '@/lib/supabase/browser'

export default function BecomeSellerDone() {
  const router = useRouter()

  useEffect(() => {
    (async () => {
      const sb = getBrowserClient()
      // يجدد الجلسة محلياً ليتضمن الـ JWT دور "seller" الجديد قبل دخول لوحة التحكم
      await sb.auth.refreshSession()
      router.replace('/dashboard?welcome=1')
    })()
  }, [router])

  return (
    <div className="min-h-screen bg-[#08080E] text-[#F0EDE6] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 bg-[#C9A84C] rounded-xl flex items-center justify-center text-[#08080E] font-black italic text-xl mx-auto mb-6 animate-pulse">D</div>
        <p className="text-sm text-gray-500">جارٍ تجهيز متجرك…</p>
      </div>
    </div>
  )
}
