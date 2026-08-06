import { useEffect } from 'react'
import { siteMetadata, structuredData } from '../app/metadata'
import type { PageMeta } from '../types'

export function Seo({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title

    const metaDescription = document.querySelector('meta[name="description"]')

    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }

    const applyMeta = (property: string, content: string, attribute: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${property}"]`)

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, property)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    applyMeta('og:title', title, 'property')
    applyMeta('og:description', description, 'property')
    applyMeta('og:type', 'website', 'property')
    applyMeta('og:image', `${siteMetadata.url}${siteMetadata.image}`, 'property')
    applyMeta('twitter:card', 'summary_large_image')
    applyMeta('twitter:title', title)
    applyMeta('twitter:description', description)

    let structuredDataScript = document.getElementById('structured-data') as HTMLScriptElement | null

    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script')
      structuredDataScript.id = 'structured-data'
      structuredDataScript.type = 'application/ld+json'
      document.head.appendChild(structuredDataScript)
    }

    structuredDataScript.text = JSON.stringify(structuredData)
  }, [description, title])

  return null
}