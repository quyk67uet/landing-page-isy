import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Clock, Star } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 overflow-hidden pt-16">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-red-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-orange-200/30 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-yellow-200/30 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Attention-grabbing headline */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
              <span className="text-red-600">Con bạn học mãi không lên điểm Toán?</span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl text-gray-700 mt-4 block">
                Đây là cách giúp học sinh yếu tăng 3 điểm sau 4 tuần – 
                <span className="text-orange-600 font-extrabold"> không cần học thêm dày đặc!</span>
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="mb-12">
            <h2 className="text-xl md:text-2xl lg:text-3xl text-gray-600 leading-relaxed">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                Giải pháp cá nhân hóa kết hợp AI & gia sư
              </span>
              <br />
              <span className="text-lg md:text-xl text-gray-500">
                Dành riêng cho học sinh lớp 9 mất gốc, ôn thi vào lớp 10
              </span>
            </h2>
          </div>

          {/* Student image */}
          <div className="mb-12 flex justify-center">
            <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center overflow-hidden shadow-2xl">
              <img
                src="/happy-female-student.png"
                alt="Học sinh vui vẻ học toán"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>

          {/* Success indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <TrendingUp className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-bold text-gray-800 mb-2">Tăng 3 điểm</h3>
              <p className="text-gray-600 text-sm">Chỉ sau 4 tuần học</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-bold text-gray-800 mb-2">AI + Gia sư</h3>
              <p className="text-gray-600 text-sm">Hỗ trợ 24/7</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <Clock className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="font-bold text-gray-800 mb-2">3 ngày miễn phí</h3>
              <p className="text-gray-600 text-sm">Trải nghiệm hoàn toàn</p>
            </div>
          </div>

          {/* Primary CTA Button */}
          <div className="mb-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-12 py-6 text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 animate-pulse"
            >
              🎁 ĐĂNG KÝ HỌC THỬ MIỄN PHÍ NGAY
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-4 text-gray-500 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>Không cần thanh toán trước</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>Không ràng buộc</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>Chỉ 50 suất/tháng</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
