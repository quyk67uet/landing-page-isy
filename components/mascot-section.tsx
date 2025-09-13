"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function MascotSection() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary rounded-full animate-float"></div>
        <div
          className="absolute top-32 right-20 w-16 h-16 bg-accent rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mascot Image */}
            <div className="text-center lg:text-left">
              <div className="flex gap-6 justify-center lg:justify-start">
                <div className="w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl flex items-center justify-center animate-float overflow-hidden">
                  <img
                    src="/isy-heart-brain.jpeg"
                    alt="ISY AI Assistant with heart and brain symbols"
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
                <div
                  className="w-80 h-80 bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl flex items-center justify-center animate-float overflow-hidden"
                  style={{ animationDelay: "0.5s" }}
                >
                  <img
                    src="/isy-working.jpeg"
                    alt="ISY working at computer"
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Gặp gỡ ISY - Người bạn học tập của bạn! 👋</h2>
                <p className="text-muted-foreground leading-relaxed">
                  ISY không chỉ là một hệ thống thông minh, mà còn là người bạn đồng hành tin cậy trong hành trình học
                  tập của bạn. Với tính cách thân thiện, kiên nhẫn và luôn sẵn sàng giúp đỡ, ISY sẽ làm cho việc học trở
                  nên thú vị và hiệu quả hơn bao giờ hết.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="p-4 hover-lift">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧠</span>
                    <div>
                      <h4 className="font-semibold text-foreground">Thông minh</h4>
                      <p className="text-sm text-muted-foreground">Hiểu và thích ứng với bạn</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 hover-lift">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">😊</span>
                    <div>
                      <h4 className="font-semibold text-foreground">Thân thiện</h4>
                      <p className="text-sm text-muted-foreground">Luôn vui vẻ và tích cực</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 hover-lift">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🤝</span>
                    <div>
                      <h4 className="font-semibold text-foreground">Đáng tin cậy</h4>
                      <p className="text-sm text-muted-foreground">Luôn bên cạnh hỗ trợ bạn</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 hover-lift">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <h4 className="font-semibold text-foreground">Nhanh chóng</h4>
                      <p className="text-sm text-muted-foreground">Phản hồi tức thì mọi lúc</p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="animate-pulse-glow">
                  Bắt đầu trò chuyện với ISY
                </Button>
                <Button variant="outline" size="lg" className="hover-lift bg-transparent">
                  Tìm hiểu thêm về ISY
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
