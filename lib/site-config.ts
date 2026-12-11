export type Broker = {
  name: string
  description: string
  logo?: string
  registrationUrl?: string
  referralCode?: string
}

export const siteConfig: {
  brandName: string
  brandNote: string
  logo: string | null
  telegramUrl: string | null
  whatsappUrl: string | null
  brokers: Broker[]
} = {
  brandName: 'TRADING TECH STREET',
  brandNote: 'LEARN. CONNECT. GROW.',
  logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trading%20tech%20street%20logo-E3kErquwZbd4FtcT1pgJqb8gjNltxP.png',
  telegramUrl: null,
  whatsappUrl: null,
  brokers: [],
}
