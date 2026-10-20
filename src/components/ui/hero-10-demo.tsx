import { Hero10, type Hero10Props } from '@/components/ui/hero-10'

const values = {
  title: 'Build faster interfaces',
  titleLine2Prefix: 'with',
  titleHighlight: 'Ready-Made Blocks',
  description:
    'Compose beautiful products from accessible, production-ready UI blocks that drop straight into your codebase.',
  socialProof: 'Trusted by 2k+ product teams',
  images: [
    '/images/poster-keuangan-organisasi.jpg',
    '/images/poster-manajemen-stok-gudang.jpg',
    '/images/poster-koperasi.jpg',
  ],
  imageAlts: [
    'Sistem Keuangan Organisasi',
    'Sistem Manajemen Stok Gudang',
    'Sistem Koperasi Simpan Pinjam',
  ],
  animation: 'subtle',
  primaryCTA: {
    ctaEnabled: true,
    text: 'Get Started',
    link: '#',
    variant: 'default',
    size: 'default',
  },
  secondaryCTA: {
    ctaEnabled: true,
    text: 'How it works',
    link: '#',
    variant: 'outline',
    size: 'default',
  },
} satisfies Hero10Props

export default function Hero10Example() {
  return <Hero10 {...values} />
}
