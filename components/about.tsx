import { Heart, Brain, Shield, Star } from "lucide-react"

export function About() {
  const qualities = [
    {
      icon: Heart,
      title: "Tận tâm",
      description: "Luôn đặt trải nghiệm học tập của bạn lên hàng đầu",
    },
    {
      icon: Brain,
      title: "Thông minh",
      description: "Sử dụng AI để cá nhân hóa hành trình học tập",
    },
    {
      icon: Shield,
      title: "Đáng tin cậy",
      description: "Bảo mật thông tin và cam kết chất lượng",
    },
    {
      icon: Star,
      title: "Vượt trội",
      description: "Mang đến trải nghiệm học tập đẳng cấp",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Câu chuyện đằng sau cái tên
              <span className="bg-gradient-to-r from-slate-600 to-teal-500 bg-clip-text text-transparent"> ISY</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                ISY không chỉ là viết tắt của <strong>Intelligent SYStem</strong>. Chúng tôi được truyền cảm hứng từ
                hình ảnh của một người bạn đồng hành hoàn hảo: thông minh, tận tâm, và luôn ở đó khi bạn cần.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Sứ mệnh của ISY là mang "người bạn" đó vào trải nghiệm học tập của bạn thông qua công nghệ, biến mỗi giờ
                học trở nên nhẹ nhàng và hiệu quả.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {qualities.map((quality, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-slate-600 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <quality.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{quality.title}</h3>
                  <p className="text-sm text-gray-600">{quality.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
