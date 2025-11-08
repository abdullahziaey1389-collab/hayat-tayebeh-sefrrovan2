export default function Register() {
  return (
    <main style={{padding:20}}>
      <h2>فرم ثبت‌نام آنلاین</h2>
      <form>
        <label>نام کامل:<br/><input name="fullName" /></label><br/>
        <label>شماره تماس:<br/><input name="phone" /></label><br/>
        <label>ایمیل:<br/><input name="email" /></label><br/>
        <button type="submit">ارسال</button>
      </form>
    </main>
  )
}