import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'LX Accounting | Certified Accounting & Tax Advisory for Expats in Portugal',
  description:
    'Professional certified accounting, tax advisory, and business services for expats and international businesses in Portugal. Payroll, invoicing, tax strategy, and registered address — all handled.',
  keywords: [
    'accounting portugal expats',
    'certified accountant lisbon',
    'tax advisory portugal',
    'expat accounting portugal',
    'LDA company portugal',
    'payroll portugal',
    'NHR tax portugal',
    'IFICI portugal',
    'business accounting lisbon',
    'english speaking accountant portugal',
  ],
  metadataBase: new URL('https://lx-accounting.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'LX Accounting | Certified Accounting & Tax Advisory for Expats in Portugal',
    description:
      'Professional certified accounting, tax advisory, and business services for expats and international businesses in Portugal.',
    url: 'https://lx-accounting.com',
    siteName: 'LX Accounting',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LX Accounting | Certified Accounting & Tax Advisory in Portugal',
    description:
      'Professional accounting and tax services for expats in Portugal.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'AccountingService',
              name: 'LX Accounting',
              url: 'https://lx-accounting.com',
              description:
                'Certified accounting, tax advisory, and business services for expats and international businesses in Portugal.',
              areaServed: {
                '@type': 'Country',
                name: 'Portugal',
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Lisbon',
                addressCountry: 'PT',
              },
              priceRange: '€€',
              serviceType: [
                'Certified Accounting',
                'Tax Advisory',
                'Payroll Processing',
                'Company Formation',
                'Tax Strategy',
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
