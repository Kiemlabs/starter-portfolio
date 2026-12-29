import type { LoadContext } from 'kiem/types'
import { works, meta } from '../../projects'

export const paths = () => works.map(({ slug }) => ({ slug }))

export function load({ params }: LoadContext) {
  const index = works.findIndex(work => work.slug === params.slug)
  if (index < 0) throw Error('Unknown project ' + params.slug)
  const work = works[index]
  return {
    work, back: '/#' + work.slug, next: works[(index + 1) % works.length],
    meta: meta(work.href, work.name, work.story, work.image)
  }
}
