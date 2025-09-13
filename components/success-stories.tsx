import { Star, TrendingUp, Award, Users } from "lucide-react"

export function SuccessStories() {
  const stories = [
    {
      name: "Dũng",
      location: "Hà Nội",
      before: "3.0",
      after: "6.8",
      timeframe: "4 tuần",
      icon: TrendingUp,
      color: "from-green-400 to-emerald-500"
    },
    {
      name: "Linh", 
      location: "TP.HCM",
      before: "Trượt đề thi thử",
      after: "Đỗ lớp chọn",
      timeframe: "6 tuần",
      icon: Award,
      color: "from-blue-400 to-cyan-500"
    },
    {
      name: "Quân",
      location: "Hải Phòng", 
      before: "Không dám hỏi bài",
      after: "Học chủ động từng ngày",
      timeframe: "3 tuần",
      icon: Users,
      color: "from-purple-400 to-pink-500"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Câu chuyện thật – Khách hàng đã thành công
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {stories.map((story, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-r ${story.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <story.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {story.name} – {story.location}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-gray-600">
                      <span className="font-medium">Trước:</span> {story.before}
                    </p>
                    <div className="flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-500 mx-2" />
                    </div>
                    <p className="text-gray-800 font-semibold">
                      <span className="font-medium">Sau:</span> {story.after}
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 font-medium">
                    Chỉ sau <span className="text-orange-600 font-bold">{story.timeframe}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Key insight */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              🎯 Tất cả các bạn đều học theo một mô hình đặc biệt:
            </h3>
            <p className="text-xl md:text-2xl font-semibold">
              Học đúng thứ cần học – theo đúng tốc độ của mình
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
