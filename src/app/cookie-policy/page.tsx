import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Site-specific: measured on the published copy (2026-12-14), the only cookie
// this site sets is the consent choice. No analytics, advertising or donation
// tools are loaded, so the template's sections about them do not apply.
const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const h2 = 'text-[22px] leading-[26px] font-[700] text-[#333] mb-[10px] mt-[20px]'
const td = 'py-2 pr-4 text-[#666] text-[14px] align-top'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className={p}>
            <em>Effective Date: December 14, 2026</em>
          </p>
          <p className={p}>
            This page explains the cookies the {siteConfig.name} website uses. A cookie is a small
            text file a website stores in your browser.
          </p>

          <h2 className={h2}>The cookie we set</h2>
          <table className="w-full text-left border-collapse mb-[10px]">
            <thead>
              <tr>
                <th className="py-2 pr-4 text-[#333] text-[14px]">Name</th>
                <th className="py-2 pr-4 text-[#333] text-[14px]">Purpose</th>
                <th className="py-2 pr-4 text-[#333] text-[14px]">Lasts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>cookie-consent</td>
                <td className={td}>
                  Remembers whether you accepted or declined the cookie notice, so it is not shown
                  on every page.
                </td>
                <td className={td}>1 year</td>
              </tr>
            </tbody>
          </table>
          <p className={p}>
            We do not use analytics, advertising or tracking cookies. Accepting or declining the
            notice does not change that today; if we ever add such a tool, it will load only after
            you accept, and this page will be updated first.
          </p>

          <h2 className={h2}>Other websites</h2>
          <p className={p}>
            The blog post and author pages show profile pictures from Gravatar. Those image requests
            go to Gravatar, which may set or read its own cookies under its own policy.
          </p>

          <h2 className={h2}>Changing your choice</h2>
          <p className={p}>
            Use the &quot;Cookie settings&quot; link at the bottom of any page to see the notice
            again, or delete this site&apos;s cookies in your browser settings. See also our{' '}
            <Link href="/privacy-policy" className="text-[#0062cc] underline">
              Privacy Policy
            </Link>
            .
          </p>

          <h2 className={h2}>Contact us</h2>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
