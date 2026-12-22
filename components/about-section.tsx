'use client'

import { useLanguage } from '@/contexts/language-context'

const content = {
  ja: {
    title: 'About Me',
    paragraph1: '私の専門分野は、人工知能(AI)プロダクトの実装全体をカバーしています。アイデアやデザインから機械学習機能の生成、ウェブクラウドを使用したソフトウェア開発、バックエンド技術、モデル実装、そしてサービス展開後のモデル改善まで携わっています。また、AIの説明可能性や公平性などの信頼できるAI(Trustworthy AI)が私の研究関心領域です。',
    dfkiTitle: 'DFKI ホームページの経歴',
  },
  en: {
    title: 'About Me',
    paragraph1: 'My area of expertise encompasses the entire Artificial Intelligence (AI) product implementation: from an idea or design to generation of machine learning function, developing software using web clouds, some backend techniques, model implementation, and improving the model after deploying the service. Also, Trustworthy AI such as explainability and fairness (or more) of AI is my interest.',
    dfkiTitle: 'DFKI Homepage Bio',
  },
}

export function AboutSection() {
  const { language } = useLanguage()
  const texts = content[language]

  return (
    <section className="px-4 py-phi-55 md:py-phi-89" id="about">
      <div className="container mx-auto max-w-phi">
        <h2 className="mb-phi-34 text-balance md:mb-phi-55 text-center font-serif text-phi-3xl font-bold tracking-tight md:text-phi-4xl">
          {texts.title}
        </h2>

        <div className="grid gap-phi-34 leading-phi text-muted-foreground lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:items-start">
          <p>{texts.paragraph1}</p>

          <div className="rounded-lg border border-border bg-card p-phi-21 md:px-phi-34">
            <h3 className="mb-phi-13 text-phi-lg font-semibold text-foreground">{texts.dfkiTitle}</h3>
            <a
              href="https://www.dfki.de/en/web/about-us/employee/person/kowa01"
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-secondary hover:underline"
            >
              https://www.dfki.de/en/web/about-us/employee/person/kowa01
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
