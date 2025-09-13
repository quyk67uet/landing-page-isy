"use client"

import { Button } from "@/components/ui/button"
import { Menu, Phone } from "lucide-react"

function Navbar() {
  const scrollToSignup = () => {
    const signupSection = document.querySelector('#signup-form')
    signupSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="relative flex items-center h-18">
          <div className="flex items-center gap-3">
            <img
              src="/isy-logo.png"
              alt="ISY Logo"
              className="w-12 h-auto"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-10 absolute left-1/2 transform -translate-x-1/2">
            <a
              href="#solution"
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium text-[15px] relative group"
            >
              Giải pháp
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a
              href="#success-stories"
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium text-[15px] relative group"
            >
              Thành công
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium text-[15px] relative group"
            >
              Phản hồi
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="hidden sm:flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">1900-1234</span>
            </div>
            <Button
              onClick={scrollToSignup}
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 animate-pulse"
            >
              🎁 HỌC THỬ MIỄN PHÍ
            </Button>
            <Button variant="ghost" size="sm" className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              <Menu className="w-5 h-5 text-gray-700" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export { Navbar }
