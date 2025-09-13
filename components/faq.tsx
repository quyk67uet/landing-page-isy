"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "Con tôi yếu quá có học nổi không?",
      answer: "Có – chương trình dành riêng cho học sinh mất gốc, học lại từ nền tảng. AI sẽ phân tích và tạo lộ trình phù hợp với trình độ hiện tại của con, đảm bảo con theo kịp và tiến bộ từng ngày."
    },
    {
      question: "Tôi không rành công nghệ thì sao?",
      answer: "App dùng rất đơn giản – có hướng dẫn cụ thể từng bước. Đội ngũ hỗ trợ sẽ gọi điện trực tiếp để hướng dẫn bạn cài đặt và sử dụng. Ngoài ra, con cũng sẽ được hỗ trợ trực tiếp tại trung tâm."
    },
    {
      question: "Sau 3 ngày học thử có bị ép mua không?",
      answer: "Hoàn toàn không. Bạn chỉ mua nếu thấy phù hợp. Chúng tôi tin vào chất lượng sản phẩm và muốn bạn thực sự hài lòng trước khi quyết định tiếp tục."
    },
    {
      question: "Làm sao biết con có tiến bộ thực sự?",
      answer: "Bạn sẽ nhận báo cáo chi tiết hàng tuần qua email và app, bao gồm: điểm số các bài kiểm tra, thời gian học, phần đã hoàn thành, và đánh giá từ gia sư. Tất cả đều minh bạch và cụ thể."
    },
    {
      question: "Chi phí như thế nào sau 3 ngày miễn phí?",
      answer: "Chúng tôi có nhiều gói phù hợp với ngân sách gia đình. Tuy nhiên, trong 3 ngày trải nghiệm, bạn sẽ được tư vấn cụ thể về gói phù hợp nhất với nhu cầu và khả năng của con."
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <HelpCircle className="w-12 h-12 text-blue-600" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
                Câu hỏi thường gặp (FAQ)
              </h2>
            </div>
            <p className="text-xl text-gray-600">
              Những thắc mắc phổ biến từ phụ huynh
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 rounded-2xl transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 pr-4">
                    Q: {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                      <p className="text-gray-700 leading-relaxed">
                        <span className="font-semibold text-blue-700">A:</span> {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">
                Vẫn còn thắc mắc?
              </h3>
              <p className="text-lg mb-6">
                Đăng ký ngay để được tư vấn trực tiếp từ chuyên gia giáo dục
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                  <span className="text-yellow-300 font-bold">📞 Hotline: 1900-1234</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                  <span className="text-yellow-300 font-bold">💬 Chat 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
