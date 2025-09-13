import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Chị Lan",
      location: "Hà Nội",
      avatar: "/happy-female-student.png",
      content: "Con tôi từng học thêm ở 2 chỗ mà không lên điểm. Nhờ app này và có người hỗ trợ sát sao, con tăng hẳn 3 điểm chỉ sau 1 tháng! Giờ con tự tin với Toán hơn hẳn.",
      rating: 5,
      highlight: "Tăng 3 điểm sau 1 tháng"
    },
    {
      name: "Anh Hùng", 
      location: "TP.HCM",
      avatar: "/smiling-male-student.png",
      content: "Tôi rất yên tâm vì mỗi tuần đều nhận báo cáo tiến độ. Lần đầu tiên thấy con chủ động học! App AI phân tích rất chi tiết, giúp con học đúng trọng tâm.",
      rating: 5,
      highlight: "Con học chủ động lần đầu tiên"
    },
    {
      name: "Cô Minh",
      location: "Đà Nẵng", 
      avatar: "/friendly-student-portrait.png",
      content: "Sau 3 năm dạy học, tôi thấy mô hình này rất hiệu quả. Học sinh được hỗ trợ cá nhân hóa, không bỏ lại ai phía sau. Phụ huynh cũng yên tâm theo dõi tiến độ.",
      rating: 5,
      highlight: "Cá nhân hóa hiệu quả"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Lời chứng thực – 
              <span className="text-blue-600"> Feedback từ phụ huynh thật</span>
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-yellow-400 fill-current" />
              ))}
              <span className="text-2xl font-bold text-gray-700 ml-4">5.0/5</span>
            </div>
            <p className="text-xl text-gray-600">
              Hơn 500+ phụ huynh tin tưởng và hài lòng
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Quote icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-gray-700 text-center leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </blockquote>

                {/* Highlight */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 mb-6 text-center">
                  <p className="text-sm font-semibold text-green-700">
                    ⭐ {testimonial.highlight}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl p-8 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              🏆 Được tin tưởng bởi hàng trăm gia đình
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-yellow-300 mb-2">500+</div>
                <p className="text-white/90">Phụ huynh hài lòng</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-yellow-300 mb-2">98%</div>
                <p className="text-white/90">Tỷ lệ thành công</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-yellow-300 mb-2">3+</div>
                <p className="text-white/90">Điểm tăng trung bình</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
