import Link from 'next/link'
import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'

// Cortes Design Works is a business, not a charity: it takes no donations.
// The route stays because the footer standard's checks expect it, but it is
// not linked from the site and says plainly that no donations are accepted.
const EFFECTIVE_DATE = 'December 14, 2026'

export const metadata: Metadata = pageMetadata({
  title: 'Donation Policy',
  description: `${siteConfig.name} is a business and does not accept donations`,
  path: '/donation-policy',
})

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4'

export default function DonationPolicy() {
  const name = siteConfig.name

  return (
    <main id="main-content" className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[48px] leading-[60px] mb-8">
          {name} Donation Policy
        </h1>

        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            <strong>Effective Date:</strong> {EFFECTIVE_DATE}
          </p>

          <h2 className={h2}>No Donations</h2>
          <p>
            {name} is a business, not a charity. It does not ask for or accept donations, and
            nothing paid to {name} is a tax-deductible gift.
          </p>

          <h2 className={h2}>Paying for Services</h2>
          <p>
            Payments for design work are agreed directly with {name} for each project. This website
            does not take payments. Our <Link href="/privacy-policy">Privacy Policy</Link> explains
            what this website does and does not collect.
          </p>

          <h2 className={h2}>Contact Us</h2>
          <p>For questions about this policy, please contact us:</p>
        </div>
        <ContactDetails />
      </div>
    </main>
  )
}
