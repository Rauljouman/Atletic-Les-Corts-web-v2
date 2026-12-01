import { FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'
import { socialLinks } from '../../../data/socialLinks'

export default function SocialLinks() {
  const links = [
    {
      name: 'Instagram',
      url: socialLinks.instagram,
      icon: FaInstagram,
    },
    {
      name: 'YouTube',
      url: socialLinks.youtube,
      icon: FaYoutube,
    },
    {
      name: 'TikTok',
      url: socialLinks.tiktok,
      icon: FaTiktok,
    },
  ]

  return (
    <div className="flex items-center gap-6">
      {links.map(({ name, url, icon: Icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="text-white transition-colors hover:text-primary"
        >
          <Icon size={30} />
        </a>
      ))}
    </div>
  )
}