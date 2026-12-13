import { portfolio } from '~~/content/portfolio'

export function absoluteUrl(path: string): string {
  return new URL(path, portfolio.siteUrl).toString()
}

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function usePageSeo(options: { title: string; description: string; path: string }) {
  const url = absoluteUrl(options.path)
  const image = absoluteUrl('/og-image.png')
  useSeoMeta({
    title: options.title,
    description: options.description,
    ogType: 'website',
    ogSiteName: portfolio.person.name,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: `${portfolio.person.name}, ${portfolio.person.jobTitle}`,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
