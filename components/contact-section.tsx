'use client'

import { Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const content = {
  ja: {
    title: "Contact",
    description: "研究に関するご質問や共同研究のご提案がございましたら、お気軽にご連絡ください。",
  },
  en: {
    title: "Contact",
    description: "Please feel free to contact me if you have any questions about research or collaboration proposals.",
  },
}

export function ContactSection() {
  const { language } = useLanguage()
  const texts = content[language]

  return (
    <section className="px-4 py-phi-55 md:py-phi-89" id="contact">
      <div className="container mx-auto max-w-phi-major text-center">
        <h2 className="mb-phi-21 text-balance font-serif text-phi-3xl font-bold tracking-tight md:text-phi-4xl">{texts.title}</h2>

        <p className="mb-phi-34 text-pretty leading-phi text-muted-foreground">
          {texts.description}
        </p>

        <div className="flex flex-col items-center gap-phi-21 sm:flex-row sm:justify-center sm:gap-phi-34">
          <div className="flex items-center gap-phi-13">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-medium text-foreground">Kaiserslautern, Germany</p>
            </div>
          </div>

          <div className="flex items-center gap-phi-13">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Mail className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Email</p>
              <a href="mailto:ko.watanabe@dfki.de" className="font-medium text-secondary hover:underline">
                ko.watanabe@dfki.de
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-phi-55 border-t border-border pt-phi-34 md:mt-phi-89 text-center">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Ko Watanabe. All rights reserved.</p>
      </footer>
    </section>
  )
}
