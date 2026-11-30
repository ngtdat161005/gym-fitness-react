import { useEffect } from 'react'
import pageMeta from '../data/pageMeta.json'

function usePageMeta(title, description) {
  useEffect(() => {
    const descriptionMeta = document.querySelector('meta[name="description"]')
    document.title = title
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', description)
    }

    return () => {
      document.title = pageMeta.default.title
      if (descriptionMeta) {
        descriptionMeta.setAttribute('content', pageMeta.default.description)
      }
    }
  }, [title, description])
}

export default usePageMeta
