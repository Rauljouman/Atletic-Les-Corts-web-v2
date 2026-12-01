import type { ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
}

export default function LegalLayout({ title, children }: Props) {
  return (
    <section className="bg-background px-4 py-12 md:px-8 md:py-16">
      <article className="mx-auto max-w-5xl rounded-xl bg-surface p-6 shadow-sm md:p-12">

        <h1 className="mb-4 text-4xl font-bold uppercase md:text-5xl">
          {title}
        </h1>

        <div className="mb-8 h-1 w-20 bg-primary" />

        <div className="space-y-8 leading-relaxed text-gray-700
          [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-secondary
          [&_p]:mb-3 [&_a]:text-primary-dark [&_a]:underline">
          {children}
        </div>

      </article>
    </section>
  )
}