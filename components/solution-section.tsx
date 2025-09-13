import { Brain, Users, BarChart3, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SolutionSection() {
  const features = [
    {
      icon: Brain,
      title: "🎯 App AI cá nhân hóa",
      benefit: "Làm bài test đầu vào ➜ phân tích điểm yếu ➜ tạo lộ trình riêng",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "👨‍🏫 Gia sư tại trung tâm", 
      benefit: "Học sinh được hỗ trợ khi không hiểu bài – không còn bỏ qua phần khó",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: BarChart3,
      title: "📊 Báo cáo gửi phụ huynh",
      benefit: "Biết rõ con đang học phần nào, tiến bộ ra sao mỗi tuần",
      color: "from-purple-500 to-pink-500"
    }
  ]

  const benefits = [
    "Không cần học nhiều – chỉ học đúng phần yếu",
    "Không lo lắng – có người kèm ngay khi con bí",
    "Không đoán mò – AI đã chỉ rõ cần học gì, học như thế nào",
    "Không bị mất kiểm soát – phụ huynh theo dõi tiến độ qua báo cáo hàng tuần"
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Giải pháp <span className="text-blue-600">KHÁC BIỆT</span>
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-600 mb-8">
              ✅ Mô hình AI + Gia sư "Hybrid 3 trong 1"
            </h3>
          </div>

          {/* Solution features */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {feature.title}
                </h3>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-700 mb-3">Lợi ích thực tế:</h4>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.benefit}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Why choose us today */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 md:p-12 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              Lý do nên học thử ngay hôm nay:
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-md">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 font-medium leading-relaxed">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-12 py-6 text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 animate-pulse"
            >
              🚀 TRẢI NGHIỆM NGAY - MIỄN PHÍ 3 NGÀY
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
