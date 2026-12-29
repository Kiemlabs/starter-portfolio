import config from '../kiem.config.json'

export const works = [
  {
    slug: 'plinth', name: 'House on a plinth', place: 'De Pinte', kind: 'House', year: '2026',
    alt: 'A brick house with a broad floating canopy between three poplars.',
    story: 'A low wall marks the edge of a sunken garden. At its centre a deep canopy turns the threshold into a place for reading through the first drops of rain.',
    detail: 'Red brick, oiled ash, cast concrete'
  },
  {
    slug: 'fold', name: 'Folded roof', place: 'Eeklo', kind: 'Workshop', year: '2025',
    alt: 'A pair of timber gables with two full-height workshop doors.',
    story: 'The two bays share a long workbench. Morning light reaches one side first, then the other. We left the timber untreated so the west wall will slowly silver.',
    detail: 'Larch, zinc, reclaimed glass'
  },
  {
    slug: 'tide', name: 'Tidal rooms', place: 'Ostend', kind: 'Residency', year: '2024',
    alt: 'A small blue courtyard building with three rounded openings beside a dune.',
    story: 'One room for each writer and a sheltered space in between. The openings face the dunes. From the long table, the arc of each window frames a different patch of sky.',
    detail: 'Lime wash, blue tile, white oak'
  }
].map((work, i) => ({
  ...work, href: '/work/' + work.slug + '/', image: '/' + work.slug + '.svg',
  number: String(i + 1).padStart(2, '0')
}))

export function meta(path: string, title: string, description: string, image: string) {
  return {
    title: title + ' · North Room', description,
    url: new URL(path, config.site).href, image: new URL(image, config.site).href
  }
}
