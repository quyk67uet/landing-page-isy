import { Calendar, Target, TrendingUp, Award } from "lucide-react"

export function LearningProgress() {
  const weeks = [
    {
      week: "Tuần 1",
      goal: "Test đầu vào – Xác định điểm yếu",
      icon: Target,
      color: "from-red-400 to-orange-400",
      bgColor: "bg-red-50"
    },
    {
      week: "Tuần 2", 
      goal: "Ôn tập nền tảng",
      icon: Calendar,
      color: "from-orange-400 to-yellow-400",
      bgColor: "bg-orange-50"
    },
    {
      week: "Tuần 3",
      goal: "Luyện đề cơ bản", 
      icon: TrendingUp,
      color: "from-yellow-400 to-green-400",
      bgColor: "bg-yellow-50"
    },
    {
      week: "Tuần 4",
      goal: "Luyện đề nâng cao + sửa lỗi",
      icon: Award,
      color: "from-green-400 to-blue-400", 
      bgColor: "bg-green-50"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Kết quả học sinh sau <span className="text-blue-600">30 ngày</span>
            </h2>
            <p className="text-xl text-gray-600">
              Lộ trình được thiết kế khoa học để đảm bảo tiến bộ từng tuần
            </p>
          </div>

          {/* Progress timeline */}
          <div className="relative">
            {/* Progress line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-300 via-yellow-300 to-green-300 rounded-full hidden md:block"></div>
            
            <div className="space-y-8 md:space-y-16">
              {weeks.map((week, index) => (
                <div key={index} className={`relative ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex flex-col md:flex items-center`}>
                  {/* Week card */}
                  <div className={`w-full md:w-5/12 ${week.bgColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300`}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${week.color} rounded-2xl flex items-center justify-center`}>
                        <week.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {week.week}
                      </h3>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6">
                      <h4 className="font-semibold text-gray-700 mb-3">Mục tiêu:</h4>
                      <p className="text-lg text-gray-800 font-medium leading-relaxed">
                        {week.goal}
                      </p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className={`w-8 h-8 bg-gradient-to-r ${week.color} rounded-full border-4 border-white shadow-lg z-10`}></div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Results highlight */}
          <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              📈 Kết quả sau 1 tháng:
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Tăng điểm trung bình</h4>
                <p className="text-3xl font-extrabold text-yellow-300">+3.0</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Tự tin với Toán</h4>
                <p className="text-3xl font-extrabold text-yellow-300">95%</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Học chủ động</h4>
                <p className="text-3xl font-extrabold text-yellow-300">100%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
