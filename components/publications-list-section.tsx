'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface Publication {
  title: string
  authors: string
  venue: string
  year: string
  citations: number
  url?: string
  dateOrder?: number // 最新順のURLから取得した順序
}

const INITIAL_DISPLAY_COUNT = 5

const content = {
  ja: {
    title: "Publications",
    showMore: "もっと見る",
    citations: "引用件数",
    noPublications: "論文データを読み込んでいます...",
    mostCited: "引用数上位",
    latest: "最新論文",
  },
  en: {
    title: "Publications",
    showMore: "Show More",
    citations: "Citations",
    noPublications: "Loading publications...",
    mostCited: "Most Cited",
    latest: "Latest",
  },
}

export function PublicationsListSection() {
  const { language } = useLanguage()
  const texts = content[language]
  const [publications, setPublications] = useState<Publication[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // ビルド時に生成されたJSONファイルを読み込む
    const loadPublications = async () => {
      try {
        const response = await fetch('/scholar-publications.json', {
          cache: 'no-cache',
        })
        if (response.ok) {
          const data: Publication[] = await response.json()
          if (Array.isArray(data) && data.length > 0) {
            setPublications(data)
            console.log(`Loaded ${data.length} publications`)
          } else {
            console.warn('Publications data is empty or invalid')
          }
        } else {
          console.error(`Failed to load publications data: ${response.status} ${response.statusText}`)
        }
      } catch (error) {
        console.error('Error loading publications data:', error)
        // デバッグ用: エラーの詳細を表示
        if (error instanceof Error) {
          console.error('Error message:', error.message)
          console.error('Error stack:', error.stack)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadPublications()
  }, [])

  // 引用件数でソート（降順）
  const sortedByCitations = [...publications].sort((a, b) => b.citations - a.citations)
  const mostCitedPublications = sortedByCitations.slice(0, INITIAL_DISPLAY_COUNT)

  // 最新順でソート（dateOrderを使用、なければ年でソート）
  const sortedByDate = [...publications]
    .filter(pub => {
      // dateOrderがあるか、年が有効なものだけをフィルタリング
      if (pub.dateOrder !== undefined) return true
      const year = parseInt(pub.year.trim())
      return !isNaN(year) && year > 0
    })
    .sort((a, b) => {
      // dateOrderを優先
      if (a.dateOrder !== undefined && b.dateOrder !== undefined) {
        return a.dateOrder - b.dateOrder
      }
      if (a.dateOrder !== undefined) return -1
      if (b.dateOrder !== undefined) return 1

      // dateOrderがない場合は年でソート
      const yearA = parseInt(a.year.trim())
      const yearB = parseInt(b.year.trim())
      // 年が同じ場合は引用数でソート（降順）
      if (yearB === yearA) {
        return b.citations - a.citations
      }
      return yearB - yearA
    })
  const latestPublications = sortedByDate.slice(0, INITIAL_DISPLAY_COUNT)

  const hasMore = publications.length > INITIAL_DISPLAY_COUNT

  const scholarUrl = language === 'ja'
    ? 'https://scholar.google.com/citations?user=AluAUmEAAAAJ&hl=ja'
    : 'https://scholar.google.com/citations?user=AluAUmEAAAAJ&hl=en'

  return (
    <section className="px-4 py-phi-55 md:py-phi-89 overflow-x-hidden" id="publications-list">
      <div className="container mx-auto max-w-phi">
        <h2 className="mb-phi-34 text-balance md:mb-phi-55 text-center font-serif text-phi-3xl font-bold tracking-tight md:text-phi-4xl">
          {texts.title}
        </h2>

        {isLoading ? (
          <div className="text-center text-muted-foreground">
            <p>{texts.noPublications}</p>
          </div>
        ) : publications.length === 0 ? (
          <div className="text-center text-muted-foreground">
            <p>No publications available. Please check Google Scholar.</p>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="mt-4 gap-2"
            >
              <a
                href={scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-5 w-5" />
                View on Google Scholar
              </a>
            </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-phi-34 grid-cols-1 md:grid-cols-2 w-full min-w-0">
              {/* 左カラム: 引用数上位 */}
              <div className="flex flex-col w-full min-w-0">
                <h3 className="mb-phi-21 text-phi-lg font-semibold text-foreground">
                  {texts.mostCited}
                </h3>
                <div className="space-y-phi-13 w-full min-w-0">
                  {mostCitedPublications.map((pub, index) => (
                    <Card key={`cited-${index}`} className="transition-shadow hover:shadow-md w-full max-w-full overflow-hidden min-w-0">
                      <CardContent className="flex flex-1 flex-col">
                        <h4 className="mb-2 text-base font-semibold text-foreground line-clamp-3 min-h-[4.5rem] break-words overflow-wrap-anywhere">
                          {pub.url ? (
                            <a
                              href={pub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {pub.title}
                            </a>
                          ) : (
                            pub.title
                          )}
                        </h4>
                        <p className="mb-1 text-xs text-muted-foreground truncate w-full" title={pub.authors}>{pub.authors}</p>
                        <p className="mb-2 text-xs text-muted-foreground truncate w-full" title={`${pub.venue} (${pub.year})`}>
                          {pub.venue} ({pub.year})
                        </p>
                        <div className="mt-auto flex items-center gap-2 flex-wrap w-full">
                          <Badge variant="secondary" className="text-xs w-fit flex-shrink-0 whitespace-nowrap">
                            {texts.citations}: {pub.citations}
                          </Badge>
                          {pub.url && (
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="h-7 text-xs flex-shrink-0"
                            >
                              <a
                                href={pub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whitespace-nowrap"
                              >
                                <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                View
                              </a>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* 右カラム: 最新論文 */}
              <div className="flex flex-col w-full min-w-0">
                <h3 className="mb-phi-21 text-phi-lg font-semibold text-foreground">
                  {texts.latest}
                </h3>
                <div className="space-y-phi-13 w-full min-w-0">
                  {latestPublications.map((pub, index) => (
                    <Card key={`latest-${index}`} className="transition-shadow hover:shadow-md w-full max-w-full overflow-hidden min-w-0">
                      <CardContent className="flex flex-1 flex-col">
                        <h4 className="mb-2 text-base font-semibold text-foreground line-clamp-3 min-h-[4.5rem] break-words overflow-wrap-anywhere">
                          {pub.url ? (
                            <a
                              href={pub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {pub.title}
                            </a>
                          ) : (
                            pub.title
                          )}
                        </h4>
                        <p className="mb-1 text-xs text-muted-foreground truncate w-full" title={pub.authors}>{pub.authors}</p>
                        <p className="mb-2 text-xs text-muted-foreground truncate w-full" title={`${pub.venue} (${pub.year})`}>
                          {pub.venue} ({pub.year})
                        </p>
                        {pub.url && (
                          <div className="mt-auto w-full">
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="h-7 text-xs flex-shrink-0"
                            >
                              <a
                                href={pub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whitespace-nowrap"
                              >
                                <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                View
                              </a>
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {hasMore && (
              <div className="mt-phi-34 text-center">
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="gap-2"
                >
                  <a
                    href={scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-5 w-5" />
                    {texts.showMore} - Google Scholar
                  </a>
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

