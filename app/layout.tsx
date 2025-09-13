import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Toán 9 Dễ Hiểu - Thi Vào 10 Tự Tin",
  description: "Giải pháp cá nhân hóa kết hợp AI & gia sư giúp học sinh lớp 9 mất gốc tăng 3 điểm sau 4 tuần. Học thử MIỄN PHÍ 3 ngày!",
  keywords: "học toán lớp 9, gia sư toán, AI giáo dục, ôn thi vào 10, học thêm toán, cải thiện điểm toán",
  icons: {
    icon: "/favicon.ico", 
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${inter.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
