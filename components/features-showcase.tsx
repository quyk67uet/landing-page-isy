"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const features = [
  {
    title: "AI Thông minh",
    description: "Công nghệ AI tiên tiến hiểu và thích ứng với cách học của bạn",
    icon: "🤖",
    color: "from-blue-500/20 to-teal-500/20",
  },
  {
    title: "Học tập cá nhân hóa",
    description: "Mỗi bài học được thiết kế riêng dựa trên năng lực và mục tiêu của bạn",
    icon: "👤",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Tương tác sinh động",
    description: "Trải nghiệm học tập thú vị với video, trò chơi và bài tập tương tác",
    icon: "🎯",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Theo dõi tiến độ",
    description: "Báo cáo chi tiết giúp bạn nắm rõ quá trình học tập và cải thiện",
    icon: "📊",
    color: "from-teal-500/20 to-slate-500/20",
  },
  {
    title: "Hỗ trợ 24/7",
    description: "ISY luôn sẵn sàng giải đáp thắc mắc và hỗ trợ bạn mọi lúc",
    icon: "💬",
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Cộng đồng học tập",
    description: "Kết nối với bạn bè, chia sẻ kinh nghiệm và cùng nhau tiến bộ",
    icon: "👥",
    color: "from-indigo-500/20 to-teal-500/20",
  },
]

export function FeaturesShowcase() {
  return (
    <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Tính năng nổi bật của ISY</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá những tính năng độc đáo giúp ISY trở thành người bạn học tập hoàn hảo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-6 hover-lift animate-float bg-gradient-to-br ${feature.color} border-0 backdrop-blur-sm`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-center">
                <div className="text-4xl mb-4 animate-bounce-gentle" style={{ animationDelay: `${index * 0.2}s` }}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="animate-pulse-glow">
            Khám phá tất cả tính năng
          </Button>
        </div>
      </div>
    </section>
  )
}
