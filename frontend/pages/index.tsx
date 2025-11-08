import Link from 'next/link'

export default function Home() {
  return (
    <main style={{padding:20}}>
      <h1>مدرسه حیات طیبه — MVP</h1>
      <p>خوش آمدید. این نسخه scaffold اولیه است.</p>
      <ul>
        <li><Link href="/register">ثبت‌نام دانش‌آموز</Link></li>
        <li><Link href="/admin">داشبورد ادمین (در توسعه)</Link></li>
      </ul>
    </main>
  )
}