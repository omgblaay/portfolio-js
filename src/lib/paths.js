const base = import.meta.env.BASE_URL

export const sitePath = (path = '') => `${base}${path.replace(/^\/+/, '')}`

export const isCaseStudyPath = (pathname) =>
  ['loadoutize', 'ldtize'].some((slug) => pathname.startsWith(sitePath(`project/${slug}`)))
