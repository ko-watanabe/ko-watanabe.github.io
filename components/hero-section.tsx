'use client'

import { Github, Linkedin, ExternalLink, FileText, Presentation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { LocationBadge } from "@/components/location-badge"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

const content = {
  ja: {
    lead: "ドイツ・カイザースラウテルンを拠点とする信頼できるAI＆HCI研究者です。",
    description: "AIプロダクトの実装全体を専門としており、アイデアやデザインから機械学習機能の生成、ウェブクラウドを使用したソフトウェア開発、モデル実装、そしてサービス展開後の改善まで携わっています。また、AIの説明可能性や公平性などの信頼できるAIにも関心があります。",
    scholarLink: "https://scholar.google.com/citations?user=AluAUmEAAAAJ&hl=ja",
  },
  en: {
    lead: null,
    description: "I am a Trustworthy AI & Human-Centered AI Researcher based in Kaiserslautern, Germany. My area of expertise encompasses the entire Artificial Intelligence (AI) product implementation: from an idea or design to generation of machine learning function, developing software using web clouds, some backend techniques, model implementation, and improving the model after deploying the service. Also, Trustworthy AI such as explainability and fairness (or more) of AI is my interest.",
    scholarLink: "https://scholar.google.com/citations?user=AluAUmEAAAAJ&hl=en",
  },
}

export function HeroSection() {
  const { language } = useLanguage()
  const texts = content[language]
  const cvFile = language === "ja" ? "/cv/ko_watanabe_cv_ja.pdf" : "/cv/ko_watanabe_cv_en.pdf"

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/5 px-4 py-phi-89">
      <LanguageSwitcher />

      {/* A 987 x 610 golden rectangle: 610 square (text), 377 square (portrait), 377 x 233 (links). */}
      <div className="mx-auto grid w-full max-w-phi gap-phi-34 lg:aspect-[987/610] lg:grid-cols-[610fr_377fr] lg:grid-rows-[377fr_233fr] lg:gap-0">
        <div className="flex items-center justify-center lg:col-start-2 lg:row-start-1">
          <div className="relative h-[233px] w-[233px] lg:h-[288px] lg:w-[288px]">
            <Image
              src="/ko-watanabe.jpg"
              alt="Ko Watanabe"
              fill
              loading="eager"
              className="rounded-full object-cover shadow-lg"
              unoptimized
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center text-center lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:items-start lg:px-phi-34 lg:text-left">
          <LocationBadge />

          <Badge variant="secondary" className="mb-2 px-3 py-1 text-base">
            Dr.-Ing
          </Badge>
          <h1 className="mb-phi-21 whitespace-nowrap font-serif text-phi-3xl font-bold tracking-tight md:text-phi-5xl">
            Ko Watanabe
          </h1>

          <p className="mb-phi-8 text-phi-lg text-foreground">Trustworthy AI & Human-Centered AI Researcher</p>

          <p className="mb-phi-34 text-muted-foreground">
            <span className="md:hidden">DFKI GmbH</span>
            <span className="hidden md:inline">German Research Center for Artificial Intelligence (DFKI)</span>
          </p>

          <p className="max-w-phi-major text-pretty leading-phi text-muted-foreground">
            {texts.lead && <span className="block md:whitespace-nowrap">{texts.lead}</span>}
            {texts.description}
          </p>
        </div>

        <div className="flex items-center lg:col-start-2 lg:row-start-2 lg:px-phi-21">
          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-phi-13">
              <Button variant="outline" size="lg" asChild className="w-full">
                <a href="https://github.com/ko-watanabe" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Github className="h-5 w-5" />
                  GitHub
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full">
                <a
                  href="https://www.linkedin.com/in/ko-watanabe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <Linkedin className="h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full">
                <a
                  href={texts.scholarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <ExternalLink className="h-5 w-5" />
                  Google Scholar
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full">
                <a
                  href="https://www.researchgate.net/profile/Ko-Watanabe-3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <ExternalLink className="h-5 w-5" />
                  ResearchGate
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full">
                <a href={cvFile} download className="gap-2">
                  <FileText className="h-5 w-5" />
                  CV
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full">
                <a href="/slides/" className="gap-2">
                  <Presentation className="h-5 w-5" />
                  Slides
                </a>
              </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
    </section>
  )
}
