import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface Props {
  title: string
  icon: ReactNode
  url: string
  children: ReactNode
}

export default function SocialFeed({
  title,
  icon,
  url,
  children,
}: Props) {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {icon}

          <h3 className="text-3xl">
            {title}
          </h3>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 font-semibold text-primary-dark hover:underline"
        >
          Veure perfil
          <ArrowUpRight size={18} />
        </a>
      </div>

      {children}
    </section>
  )
}