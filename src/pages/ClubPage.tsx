import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ClubPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <div>
      <section id="historia" className="min-h-[60vh] p-8">
        <h1 className="text-4xl">Història del club</h1>
      </section>

      <section id="valors" className="min-h-[60vh] p-8">
        <h2 className="text-4xl">Els nostres valors</h2>
      </section>

      <section id="installacions" className="min-h-[60vh] p-8">
        <h2 className="text-4xl">Instal·lacions</h2>
      </section>
    </div>
  )
}