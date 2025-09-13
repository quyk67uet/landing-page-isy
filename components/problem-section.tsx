import { AlertTriangle, BookOpen, Clock, TrendingDown } from "lucide-react"

export function ProblemSection() {
  const problems = [
    {
      icon: TrendingDown,
      text: "Học Toán mỗi ngày nhưng điểm vẫn lẹt đẹt?",
      color: "text-red-500"
    },
    {
      icon: BookOpen,
      text: "Học thêm nhiều nơi nhưng con vẫn không hiểu bài?",
      color: "text-orange-500"
    },
    {
      icon: Clock,
      text: "Kỳ thi vào 10 sắp đến gần mà con vẫn mù mờ căn bản?",
      color: "text-yellow-500"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Phụ huynh có thể đang đối mặt với điều này:
            </h2>
          </div>

          <div className="space-y-8 mb-12">
            {problems.map((problem, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <problem.icon className={`w-8 h-8 ${problem.color}`} />
                  <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
                    {problem.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Truth revelation */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="flex items-center justify-center gap-4 mb-4">
              <AlertTriangle className="w-12 h-12 text-yellow-300" />
              <h3 className="text-2xl md:text-3xl font-bold">🎯 Sự thật là:</h3>
            </div>
            <p className="text-xl md:text-2xl font-semibold leading-relaxed">
              Con bạn không lười, con chỉ đang học sai cách.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
