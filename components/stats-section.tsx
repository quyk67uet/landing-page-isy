"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

const stats = [
  { number: 50000, label: "Học sinh đã tin tưởng", suffix: "+" },
  { number: 1200, label: "Bài học tương tác", suffix: "+" },
  { number: 98, label: "Tỷ lệ hài lòng", suffix: "%" },
  { number: 24, label: "Hỗ trợ mọi lúc", suffix: "/7" },
]

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <span>{count.toLocaleString()}</span>
}

export function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">ISY đã đồng hành cùng hàng ngàn học sinh</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Những con số ấn tượng chứng minh sự tin tưởng và hiệu quả của ISY trong việc hỗ trợ học tập
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center hover-lift animate-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <CountUp end={stat.number} />
                {stat.suffix}
              </div>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
