"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const journeySteps = [
  {
    id: 1,
    title: "Đánh giá năng lực",
    description: "ISY sẽ đánh giá trình độ hiện tại của bạn",
    detail: "Thông qua các bài kiểm tra thông minh, ISY hiểu rõ điểm mạnh và điểm cần cải thiện của bạn",
    icon: "📊",
  },
  {
    id: 2,
    title: "Lộ trình cá nhân hóa",
    description: "Tạo lộ trình học tập phù hợp riêng cho bạn",
    detail: "ISY thiết kế chương trình học dựa trên mục tiêu, thời gian và phong cách học tập của bạn",
    icon: "🎯",
  },
  {
    id: 3,
    title: "Học tập tương tác",
    description: "Trải nghiệm học tập sinh động và thú vị",
    detail: "Với các bài học tương tác, video minh họa và trò chơi giáo dục, việc học trở nên thú vị hơn bao giờ hết",
    icon: "🎮",
  },
  {
    id: 4,
    title: "Theo dõi tiến độ",
    description: "ISY luôn đồng hành và theo dõi sự tiến bộ",
    detail: "Nhận phản hồi chi tiết, gợi ý cải thiện và động viên từ ISY mọi lúc mọi nơi",
    icon: "📈",
  },
]

export function LearningJourney() {
  const [activeStep, setActiveStep] = useState(1)

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Hành trình học tập cùng ISY</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá cách ISY đồng hành cùng bạn từ những bước đầu tiên đến khi đạt được mục tiêu học tập
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Timeline */}
            <div className="md:w-1/2">
              <div className="space-y-4">
                {journeySteps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-start gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 hover-lift ${
                      activeStep === step.id ? "bg-primary/10 border-l-4 border-primary" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setActiveStep(step.id)}
                  >
                    <div
                      className={`text-2xl animate-bounce-gentle ${activeStep === step.id ? "animate-pulse-glow" : ""}`}
                    >
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-semibold mb-1 ${activeStep === step.id ? "text-primary" : "text-foreground"}`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detail Card */}
            <div className="md:w-1/2">
              <Card className="p-6 h-full animate-float">
                {journeySteps.map(
                  (step) =>
                    activeStep === step.id && (
                      <div key={step.id} className="text-center">
                        <div className="text-6xl mb-4 animate-bounce-gentle">{step.icon}</div>
                        <h3 className="text-xl font-bold text-primary mb-4">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{step.detail}</p>
                        <Button className="mt-6 animate-pulse-glow">Tìm hiểu thêm</Button>
                      </div>
                    ),
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
