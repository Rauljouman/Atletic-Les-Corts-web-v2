import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa'

import { socialLinks } from '../../data/socialLinks'
import SocialFeed from './SocialFeed'

export default function LatestNews() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        {/* Títol */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-bold uppercase tracking-widest text-primary-dark">
              Segueix-nos
            </span>

            <h2 className="mt-2 text-4xl uppercase md:text-5xl">
              L'actualitat del club
            </h2>

            <p className="mt-3 text-lg text-muted">
              Tota l'activitat del club, dins i fora de la pista.
            </p>
          </div>

          <Link
            to="/actualitat"
            className="flex items-center gap-2 font-semibold text-primary-dark"
          >
            Veure tota l'actualitat
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Instagram i TikTok */}
        <div className="grid gap-10 lg:grid-cols-2">

          <SocialFeed
            title="Instagram"
            icon={<FaInstagram size={30} className="text-primary" />}
            url={socialLinks.instagram}
          >
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(id => (
                <div
                  key={id}
                  className="flex aspect-square items-center justify-center rounded-lg bg-gray-100"
                >
                  <FaInstagram
                    size={30}
                    className="text-gray-300"
                  />
                </div>
              ))}
            </div>
          </SocialFeed>

          <SocialFeed
            title="TikTok"
            icon={<FaTiktok size={28} className="text-primary" />}
            url={socialLinks.tiktok}
          >
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(id => (
                <div
                  key={id}
                  className="flex aspect-[4/5] items-center justify-center rounded-lg bg-secondary"
                >
                  <Play size={36} className="text-white" />
                </div>
              ))}
            </div>
          </SocialFeed>

        </div>

        {/* YouTube */}
        <div className="mt-12 border-t border-border pt-10">

          <div className="mb-6 flex items-center gap-3">
            <FaYoutube size={34} className="text-primary" />

            <h3 className="text-3xl">YouTube</h3>
          </div>

          <div className="grid items-center gap-8 overflow-hidden rounded-xl border border-border bg-background md:grid-cols-2">

            <div className="flex aspect-video items-center justify-center bg-secondary">
              <Play size={60} className="text-white" />
            </div>

            <div className="p-6 lg:p-10">

              <span className="font-bold uppercase tracking-widest text-primary-dark">
                Últim vídeo
              </span>

              <h3 className="mb-4 mt-2 text-4xl">
                Canal oficial del club
              </h3>

              <p className="mb-6 text-lg text-muted">
                Segueix els partits, resums i continguts
                exclusius de l'Atlètic Les Corts Futsal.
              </p>

              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3 font-bold text-secondary hover:bg-primary-dark"
              >
                <FaYoutube size={22} />
                Subscriu-t'hi
              </a>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}