import { Shield, Gift, Clock, Star, CheckCircle } from "lucide-react"

export function GuaranteeSection() {
  const guarantees = [
    {
      icon: Shield,
      title: "🚫 Không hiệu quả – không tiếp tục",
      description: "Cam kết dừng ngay nếu không thấy kết quả",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Gift,
      title: "🎁 Học thử MIỄN PHÍ 100% trong 3 ngày",
      description: "Trải nghiệm đầy đủ mà không mất một đồng nào",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: CheckCircle,
      title: "✅ Chỉ tiếp tục khi phụ huynh và học sinh thấy phù hợp",
      description: "Quyền quyết định hoàn toàn thuộc về bạn",
      color: "from-blue-500 to-cyan-500"
    }
  ]

  const gifts = [
    {
      icon: "🧠",
      title: "1 bài test năng lực Toán chuyên sâu",
      value: "250.000đ",
      description: "Phân tích chi tiết điểm mạnh, điểm yếu"
    },
    {
      icon: "📊", 
      title: "1 bản phân tích học lực cá nhân hóa",
      value: "300.000đ",
      description: "Lộ trình học tập được thiết kế riêng"
    },
    {
      icon: "📅",
      title: "3 ngày trải nghiệm miễn phí toàn bộ hệ thống",
      value: "500.000đ", 
      description: "AI + trung tâm + báo cáo phụ huynh"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Guarantee section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12">
              Cam kết <span className="text-red-600">mạnh mẽ</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-r ${guarantee.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <guarantee.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-4 text-center leading-tight">
                  {guarantee.title}
                </h3>
                
                <p className="text-gray-600 text-center leading-relaxed">
                  {guarantee.description}
                </p>
              </div>
            ))}
          </div>

          {/* High-value gifts */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🎁 Quà tặng giá trị cao
              </h2>
              <p className="text-xl md:text-2xl">
                Khi đăng ký hôm nay, bạn sẽ nhận:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {gifts.map((gift, index) => (
                <div key={index} className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <div className="text-4xl mb-4">{gift.icon}</div>
                  <h3 className="font-bold text-lg mb-3 leading-tight">
                    {gift.title}
                  </h3>
                  <div className="bg-yellow-400 text-gray-800 rounded-full px-4 py-2 font-bold text-lg mb-3">
                    {gift.value}
                  </div>
                  <p className="text-white/90 text-sm">
                    {gift.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Total value */}
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-8 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Star className="w-8 h-8 text-yellow-300" />
                <h3 className="text-2xl md:text-3xl font-bold">
                  Tổng trị giá lớn hơn 1.000.000đ
                </h3>
                <Star className="w-8 h-8 text-yellow-300" />
              </div>
              <div className="text-4xl md:text-5xl font-extrabold text-yellow-300 mb-2">
                Hôm nay: MIỄN PHÍ 100%
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-yellow-300" />
                <p className="text-lg">
                  Chỉ áp dụng trong 7 ngày kể từ hôm nay!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
