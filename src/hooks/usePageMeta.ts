import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
export const SITE_URL = 'https://manasvi-portfolio-lemon.vercel.app'
export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = `${title} | Manasvi Mahesh Gome`
    document.title = full
    const set = (sel: string, attr: string, v: string) => document.querySelector(sel)?.setAttribute(attr, v)
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', full)
    set('meta[property="og:description"]', 'content', description)
    set('meta[property="og:url"]', 'content', SITE_URL + pathname)
    set('link[rel="canonical"]', 'href', SITE_URL + pathname)
  }, [title, description, pathname])
}
