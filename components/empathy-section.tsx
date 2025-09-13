import { Users, Heart, ArrowRight } from "lucide-react"

export function EmpathySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Expert insight */}
            <div className="space-y-6">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Tôi hiểu bạn
                  <span className="text-blue-600"> (Góc nhìn chuyên gia)</span>
                </h2>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-6">
                  <Users className="w-8 h-8 text-blue-600 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      Sau hơn 3 năm làm việc với hàng trăm học sinh yếu Toán lớp 9
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Chúng tôi nhận ra rằng: <strong>đa số các con đều bị mất gốc nhưng không ai phát hiện kịp thời.</strong>
                    </p>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border-l-4 border-orange-500">
                  <div className="flex items-center gap-3 mb-2">
                    <ArrowRight className="w-6 h-6 text-orange-500" />
                    <p className="text-lg font-semibold text-gray-800">
                      Điều duy nhất con cần là:
                    </p>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed ml-9">
                    <strong>Lộ trình học đúng từ gốc – theo năng lực cá nhân, không phải học theo lớp.</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Image */}
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-2xl">
                  <img
                    src="/friendly-student-portrait.png"
                    alt="Chuyên gia giáo dục"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
                
                {/* Trust indicators */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">3+ năm kinh nghiệm</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">Hàng trăm học sinh thành công</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">Chuyên gia giáo dục được công nhận</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
