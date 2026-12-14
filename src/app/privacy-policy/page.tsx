import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

// Site-specific: Cortes Design Works is a business, and this static site has
// no forms, accounts, analytics or advertising tags. The template's charity
// text (application forms, donations, Ad Grants) does not apply here.
const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const h2 = 'text-[22px] leading-[26px] font-[700] text-[#333] mb-[10px] mt-[20px]'
const li = 'text-[14px] text-[#666] leading-[24px] font-[500]'

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <p className={p}>
            <em>Effective Date: December 14, 2026</em>
          </p>
          <p className={p}>
            At {siteConfig.name}, accessible from {siteUrl('/')}, we respect your privacy. This
            policy explains what information this website handles and what we do with it.
          </p>

          <h2 className={h2}>Information we collect</h2>
          <p className={p}>
            This website has no contact forms, newsletter sign-up, user accounts or comment forms,
            so it does not collect personal information from you. If you contact us directly, we use
            what you send only to answer you.
          </p>

          <h2 className={h2}>Cookies</h2>
          <p className={p}>
            The site sets one cookie, which remembers whether you accepted or declined the cookie
            notice. No analytics or advertising tags are loaded. See our{' '}
            <Link href="/cookie-policy" className="text-[#0062cc] underline">
              Cookie Policy
            </Link>
            .
          </p>

          <h2 className={h2}>Content from other websites</h2>
          <p className={p}>
            Some pages (the blog post and author pages) show profile pictures from Gravatar, a
            service run by Automattic. Your browser requests those images from Gravatar, which
            receives your IP address as part of that request.
          </p>

          <h2 className={h2}>How this website is run</h2>
          <SupportingOrgDisclosure />

          <h2 className={h2}>Your rights</h2>
          <p className={p}>
            Depending on where you live, you may have the right to ask what personal information we
            hold about you, to have it corrected or deleted, and to object to its use. Contact us
            with any such request and we will respond within the time the law requires.
          </p>
          <ul className="list-disc pl-[20px] space-y-[6px] pb-[10px]">
            <li className={li}>
              Email: <ContactEmail className="text-[#0062cc] underline" />
            </li>
          </ul>

          <h2 className={h2}>Children</h2>
          <p className={p}>
            This website is intended for businesses and is not directed at children under 13. We do
            not knowingly collect information from children.
          </p>

          <h2 className={h2}>Changes to this policy</h2>
          <p className={p}>
            We may update this policy from time to time. The current version is always published on
            this page with its effective date.
          </p>

          <h2 className={h2}>Contact us</h2>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
