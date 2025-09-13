import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProblemSection } from "@/components/problem-section"
import { EmpathySection } from "@/components/empathy-section"
import { SuccessStories } from "@/components/success-stories"
import { SolutionSection } from "@/components/solution-section"
import { LearningProgress } from "@/components/learning-progress"
import { GuaranteeSection } from "@/components/guarantee-section"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { UrgencyAndSignup } from "@/components/urgency-and-signup"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <ProblemSection />
        <EmpathySection />
        <SuccessStories />
        <SolutionSection />
        <LearningProgress />
        <GuaranteeSection />
        <Testimonials />
        <FAQ />
        <UrgencyAndSignup />
        <Footer />
      </main>
    </>
  )
}
