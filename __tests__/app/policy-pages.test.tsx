import React from 'react'
import { render, screen } from '@testing-library/react'
import { PENDING_TEXT, isPending, siteConfig } from '../../src/lib/site.config'

// Import page components and their metadata exports
import DonationPolicyPage, { metadata as donationMeta } from '../../src/app/donation-policy/page'
import SecurityAckPage, {
  metadata as securityMeta,
} from '../../src/app/security-acknowledgements/page'
import CookiePolicyPage, { metadata as cookieMeta } from '../../src/app/cookie-policy/page'
import TermsPage, { metadata as termsMeta } from '../../src/app/terms-of-service/page'
import PrivacyPage, { metadata as privacyMeta } from '../../src/app/privacy-policy/page'
import VulnDisclosurePage, {
  metadata as vulnMeta,
} from '../../src/app/vulnerability-disclosure-policy/page'

const pages = [
  { name: 'Donation Policy', Component: DonationPolicyPage, meta: donationMeta },
  { name: 'Security Acknowledgements', Component: SecurityAckPage, meta: securityMeta },
  { name: 'Cookie Policy', Component: CookiePolicyPage, meta: cookieMeta },
  { name: 'Terms of Service', Component: TermsPage, meta: termsMeta },
  { name: 'Privacy Policy', Component: PrivacyPage, meta: privacyMeta },
  { name: 'Vulnerability Disclosure Policy', Component: VulnDisclosurePage, meta: vulnMeta },
]

function escapeForRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

describe('Policy page metadata', () => {
  it.each(pages)('$name should export a title', ({ meta }) => {
    expect(meta.title).toBeDefined()
    expect(typeof meta.title).toBe('string')
    expect((meta.title as string).length).toBeGreaterThan(0)
  })

  it.each(pages)('$name should export a description', ({ meta }) => {
    expect(meta.description).toBeDefined()
    expect(typeof meta.description).toBe('string')
    expect((meta.description as string).length).toBeGreaterThan(0)
  })

  // A page's own title is the PAGE name only. The root layout's
  // `title.template` (`%s | <site name>`) appends the site name, so a page that
  // also carries it renders "Privacy Policy | Acme | Acme". The full
  // composition is asserted for every route in __tests__/app/sitemap.test.ts.
  it.each(pages)('$name title omits the site name the template appends', ({ meta }) => {
    expect(typeof meta.title).toBe('string')
    expect((meta.title as string).length).toBeGreaterThan(0)
    expect(meta.title as string).not.toMatch(
      new RegExp(`\\|\\s*${escapeForRegExp(siteConfig.name)}\\s*$`)
    )
  })
})

describe('Policy page rendering', () => {
  it.each(pages)(
    '$name owns exactly one main landmark with the skip target id',
    ({ Component }) => {
      render(<Component />)
      const mains = screen.getAllByRole('main')

      expect(mains).toHaveLength(1)
      expect(mains[0]).toHaveAttribute('id', 'main-content')
    }
  )

  // This site is a business (Cortes Design Works), so its donation policy is a
  // short notice that no donations are accepted, not the template's charity
  // gift-acceptance policy.
  it('Donation Policy renders heading', () => {
    render(<DonationPolicyPage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      `${siteConfig.name} Donation Policy`
    )
  })

  it('Donation Policy says the business accepts no donations', () => {
    const { container } = render(<DonationPolicyPage />)
    const text = container.textContent ?? ''
    expect(text).toContain('does not ask for or accept donations')
    expect(text).not.toContain('Donations are tax-deductible')
    expect(text).not.toMatch(/receipt/i)
    expect(text).not.toContain('501(c)(3)')
  })

  it('Security Acknowledgements renders heading', () => {
    render(<SecurityAckPage />)
    expect(screen.getByText('Security Acknowledgements')).toBeInTheDocument()
  })

  it('Security Acknowledgements links to vulnerability disclosure policy', () => {
    render(<SecurityAckPage />)
    const link = screen.getByText('Vulnerability Disclosure Policy')
    expect(link.closest('a')).toHaveAttribute('href', '/vulnerability-disclosure-policy')
  })

  it('Cookie Policy renders heading', () => {
    render(<CookiePolicyPage />)
    expect(screen.getByText('Cookie Policy')).toBeInTheDocument()
  })

  it('Terms of Service renders heading', () => {
    render(<TermsPage />)
    expect(screen.getByRole('heading', { name: /Terms of Service/ })).toBeInTheDocument()
  })

  it('Privacy Policy renders heading', () => {
    render(<PrivacyPage />)
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument()
  })

  it('Vulnerability Disclosure Policy renders heading', () => {
    render(<VulnDisclosurePage />)
    expect(
      screen.getByRole('heading', { name: /Vulnerability Disclosure Policy/ })
    ).toBeInTheDocument()
  })
})
