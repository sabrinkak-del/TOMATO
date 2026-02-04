import type { Metadata } from "next"
import { Rubik } from "next/font/google"
import "./tomato.css"

const rubik = Rubik({
  subsets: ["latin", "hebrew"],
  variable: "--font-rubik",
})

export const metadata: Metadata = {
  title: "עגבניה — מדריך אדום",
  description:
    "מדריך בעברית לעגבניה: היסטוריה, זנים, ערכים תזונתיים, אחסון נכון ורעיונות להגשה.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={rubik.variable}>{children}</body>
    </html>
  )
}
