"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertTriangle, Clock, Users, ArrowRight, CheckCircle, Gift, Star } from "lucide-react"

export function UrgencyAndSignup() {
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    email: "",
    school: "",
    location: "",
    childName: "",
    grade: "9"
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn trong 15 phút.")
  }

  const urgencyReasons = [
    {
      icon: Users,
      text: "Số lượng học thử miễn phí giới hạn 50 bạn/tháng",
      color: "text-red-500"
    },
    {
      icon: Clock,
      text: "Ưu đãi chỉ áp dụng trong 7 ngày kể từ hôm nay",
      color: "text-orange-500"
    },
    {
      icon: AlertTriangle,
      text: "Học càng sớm, kết quả càng chắc trước kỳ thi vào 10",
      color: "text-yellow-600"
    }
  ]

  return (
    <section id="signup-form" className="py-20 bg-gradient-to-b from-red-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Urgency section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Lý do phải hành động <span className="text-red-600">NGAY</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {urgencyReasons.map((reason, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-center mb-4">
                    <reason.icon className={`w-12 h-12 ${reason.color}`} />
                  </div>
                  <p className="text-lg font-semibold text-gray-700 leading-tight">
                    ⚠️ {reason.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Main CTA Section */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-8 md:p-12 text-white mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                🟢 ĐĂNG KÝ NGAY HÔM NAY
              </h2>
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                NHẬN TRỌN BỘ ƯU ĐÃI HỌC THỬ
              </h3>
              
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <CheckCircle className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <p className="font-semibold">Không mất tiền</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <CheckCircle className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <p className="font-semibold">Không ràng buộc</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <CheckCircle className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <p className="font-semibold">Không cam kết</p>
                </div>
              </div>
            </div>

            {/* Registration Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8">
                📝 FORM ĐĂNG KÝ NGAY
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Họ tên phụ huynh *
                    </label>
                    <Input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Nhập họ tên phụ huynh"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Số điện thoại *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Nhập email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Trường học
                    </label>
                    <Input
                      type="text"
                      name="school"
                      value={formData.school}
                      onChange={handleInputChange}
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Nhập tên trường"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nơi ở
                    </label>
                    <Input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Thành phố/Tỉnh"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tên con *
                    </label>
                    <Input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                      placeholder="Nhập tên con"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Lớp *
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500"
                    >
                      <option value="8">Lớp 8</option>
                      <option value="9">Lớp 9</option>
                      <option value="10">Lớp 10</option>
                    </select>
                  </div>
                </div>

                <div className="text-center pt-6">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-16 py-6 text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 animate-pulse"
                  >
                    🚀 ĐĂNG KÝ MIỄN PHÍ NGAY
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Final value proposition */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              ❝Chỉ sau 30 giây đăng ký, bạn sẽ nhận được:❞
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <Gift className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Lộ trình cá nhân hóa cho con</h4>
                <p className="text-white/90">Được thiết kế riêng theo năng lực</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <Star className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Hệ thống học thông minh AI</h4>
                <p className="text-white/90">Phân tích và đưa ra lộ trình tối ưu</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <Users className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Hỗ trợ gia sư trực tiếp</h4>
                <p className="text-white/90">Không bỏ lại phần nào không hiểu</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <Clock className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">3 ngày học thử miễn phí</h4>
                <p className="text-white/90">Trải nghiệm đầy đủ toàn bộ hệ thống</p>
              </div>
            </div>

            {/* Inspirational closing */}
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                ❝Không có học sinh dốt – chỉ có học sinh chưa được học đúng cách.
              </h3>
              <p className="text-xl font-semibold">
                Hãy bắt đầu lại – và con bạn sẽ thay đổi.❞
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
