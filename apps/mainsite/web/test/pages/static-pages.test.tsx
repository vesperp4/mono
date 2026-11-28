import {render, screen} from '@testing-library/react'
import {describe, expect, it, vi} from 'vitest'
import AboutPage, {metadata as aboutMetadata} from '@/app/about/page'
import ContactPage, {metadata as contactMetadata} from '@/app/contact/page'
import ProjectsPage, {metadata as projectsMetadata} from '@/app/projects/page'
import {BOARD_CONTACTS, ORGANIZATION, PORTAL_SIGNUP_URL} from '@/lib/site'
import {HISTORY, PILLARS} from '@/lib/media'

vi.mock('next/navigation', () => ({usePathname: () => '/about'}))

describe('/about', () => {
  it('exports descriptive metadata', () => {
    expect(aboutMetadata.title).toBe('About — VESPER P4')
    expect(aboutMetadata.description).toBeTruthy()
  })

  it('renders the page header and the four pillars in depth', () => {
    render(<AboutPage />)
    expect(screen.getByRole('heading', {name: 'The Association.'})).toBeInTheDocument()
    for (const pillar of PILLARS) {
      expect(screen.getByRole('heading', {name: pillar.name})).toBeInTheDocument()
    }
    // Reused home sections come along.
    expect(screen.getByRole('heading', {name: 'Why VESPER?'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'What We Do.'})).toBeInTheDocument()
  })

  it('tells the chapter history with every milestone', () => {
    render(<AboutPage />)
    expect(screen.getByRole('heading', {name: 'Our Story.'})).toBeInTheDocument()
    expect(screen.getByText(HISTORY.intro)).toBeInTheDocument()
    for (const milestone of HISTORY.milestones) {
      expect(screen.getByRole('heading', {name: milestone.title})).toBeInTheDocument()
    }
  })
})

describe('/projects', () => {
  it('exports descriptive metadata', () => {
    expect(projectsMetadata.title).toBe('Projects — VESPER P4')
    expect(projectsMetadata.description).toBeTruthy()
  })

  it('renders every flagship project with its outbound link', () => {
    render(<ProjectsPage />)
    for (const [name, url] of [
      ['Main Site', 'https://vesperp4.com'],
      ['Member Portal', 'https://portal.vesperp4.com'],
      ['VesperP4 TV', 'https://dev.vesperp4.tv'],
    ] as const) {
      expect(screen.getByRole('heading', {name})).toBeInTheDocument()
      expect(screen.getByRole('link', {name: `Visit ${url.replace('https://', '')} →`})).toHaveAttribute('href', url)
    }
    expect(screen.getByText('More on the way')).toBeInTheDocument()
  })
})

describe('/contact', () => {
  it('exports descriptive metadata', () => {
    expect(contactMetadata.title).toBe('Contact — VESPER P4')
    expect(contactMetadata.description).toBeTruthy()
  })

  it('lists named board contacts with their own mailto links', () => {
    render(<ContactPage />)
    expect(BOARD_CONTACTS.length).toBeGreaterThan(0)
    for (const contact of BOARD_CONTACTS) {
      expect(screen.getByText(contact.name)).toBeInTheDocument()
      expect(screen.getByRole('link', {name: contact.email})).toHaveAttribute(
        'href',
        `mailto:${contact.email}`,
      )
    }
  })

  it('shows no generic shared inbox', () => {
    render(<ContactPage />)
    expect(document.body.textContent).not.toMatch(/\b(info|contact|hello|admin)@/i)
  })

  it('shows the registration ID and physical address', () => {
    render(<ContactPage />)
    // Rendered in the contact body and again in the footer.
    expect(screen.getAllByText(ORGANIZATION.registration.value).length).toBeGreaterThan(0)
    for (const line of ORGANIZATION.address) {
      expect(screen.getAllByText(line).length).toBeGreaterThan(0)
    }
  })

  it('links the Join CTA to the portal signup', () => {
    render(<ContactPage />)
    expect(
      screen.getByRole('link', {name: /apply on the portal/i}),
    ).toHaveAttribute('href', PORTAL_SIGNUP_URL)
  })

  it('lists the social profiles with accessible labels', () => {
    render(<ContactPage />)
    for (const label of ['LinkedIn', 'GitHub', 'Discord']) {
      // One in the contact body, one in the footer.
      expect(screen.getAllByRole('link', {name: label}).length).toBeGreaterThan(0)
    }
  })
})
