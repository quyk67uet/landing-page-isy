import { Button } from "@/components/ui/button"
import { ArrowRight, Users, BookOpen, Clock, Zap, ExternalLink } from "lucide-react"

export function Product() {
  const features = [
    {
      icon: Users,
      title: "Lộ trình cá nhân hóa",
      description:
        "ISY phân tích phong cách học tập của bạn để tạo ra con đường học tập dành riêng, giúp bạn tiến bộ nhanh nhất.",
    },
    {
      icon: BookOpen,
      title: "Nội dung tương tác sinh động",
      description:
        "Học tập không còn nhàm chán với các bài giảng tương tác, trò chơi giáo dục và dự án thực tế do ISY thiết kế.",
    },
    {
      icon: Clock,
      title: "Đồng hành 24/7",
      description:
        "Như một người bạn thật sự, ISY luôn sẵn sàng hỗ trợ và giải đáp mọi thắc mắc của bạn bất cứ lúc nào.",
    },
  ]

  return (
    <section id="platform" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Nền tảng E-learning
              <span className="bg-gradient-to-r from-slate-600 to-teal-500 bg-clip-text text-transparent">
                {" "}
                do ISY xây dựng
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Khám phá ngôi nhà tri thức được tạo ra từ trái tim và khối óc của ISY - nơi học tập trở nên thú vị và hiệu
              quả
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-slate-600 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 relative z-10">
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-teal-600" />
                    Demo nền tảng E-learning
                  </h3>
                  <p className="text-gray-600 text-sm">Trải nghiệm giao diện thực tế của nền tảng</p>
                </div>

                <div className="space-y-4">
                  {/* Landing page demo */}
                  <div className="relative group cursor-pointer">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7ZY86b50aCXiJ0PR21ubkEgHZCX2dv.png"
                      alt="Giao diện trang chủ nền tảng e-learning với học sinh và thống kê khóa học"
                      className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors duration-300 flex items-center justify-center">
                      <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Dashboard demo */}
                  <div className="relative group cursor-pointer">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ntiN8ld8MPZrNBqupAwRkcJIITkyk1.png"
                      alt="Dashboard học sinh với thống kê tiến độ, lịch học và bảng xếp hạng"
                      className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors duration-300 flex items-center justify-center">
                      <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    ✨ Giao diện thân thiện, dễ sử dụng cho mọi lứa tuổi
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-r from-blue-200 to-teal-200 rounded-2xl"></div>
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-coral-500 to-orange-500 hover:from-coral-600 hover:to-orange-600 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Bắt đầu hành trình học tập cùng ISY!
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
