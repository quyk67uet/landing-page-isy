"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Send } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-gradient-to-r from-primary to-accent rounded-3xl p-8 md:p-12 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div className="absolute inset-0 bg-white rounded-full transform translate-x-8 -translate-y-8"></div>
            <div className="absolute inset-2 bg-white rounded-full transform translate-x-6 -translate-y-6"></div>
            <div className="absolute inset-4 bg-white rounded-full transform translate-x-4 -translate-y-4"></div>
          </div>

          <div className="absolute bottom-0 left-0 w-40 h-40 opacity-5">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <path d="M20,100 Q60,20 100,100 T180,100" stroke="white" strokeWidth="2" fill="none" />
              <path d="M20,120 Q60,40 100,120 T180,120" stroke="white" strokeWidth="2" fill="none" />
              <path d="M20,140 Q60,60 100,140 T180,140" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>

          <div className="relative z-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Đăng ký nhận thông tin mới nhất</h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Nhận những cập nhật mới nhất về tính năng, mẹo học tập hiệu quả và ưu đãi đặc biệt từ ISY
            </p>

            {isSubscribed ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto">
                <div className="text-white text-lg font-medium">🎉 Cảm ơn bạn đã đăng ký!</div>
                <p className="text-white/80 text-sm mt-2">Chúng tôi sẽ gửi những thông tin hữu ích nhất đến bạn</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Nhập email của bạn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-white/70 focus:bg-white/30 focus:border-white/50"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-white text-primary hover:bg-white/90 font-medium px-6 whitespace-nowrap"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Đăng ký
                  </Button>
                </div>
                <p className="text-white/70 text-sm mt-3">
                  Chúng tôi tôn trọng quyền riêng tư của bạn. Hủy đăng ký bất cứ lúc nào.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
