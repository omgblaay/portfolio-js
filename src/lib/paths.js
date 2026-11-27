import { caseStudySlugs } from '../data/caseStudySlugs.js'

const base = import.meta.env.BASE_URL

export const sitePath = (path = '') => `${base}${path.replace(/^\/+/, '')}`

export const getCaseStudySlug = (pathname) => {
  const match = pathname.match(/\/project\/([^/]+)\/?$/)
  const slug = match?.[1] === 'ldtize' ? 'loadoutize' : match?.[1]
  return caseStudySlugs.includes(slug) ? slug : null
}

export const isCaseStudyPath = (pathname) => Boolean(getCaseStudySlug(pathname))
