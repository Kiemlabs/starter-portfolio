import { works, meta } from '../projects'

export function load() {
  return {
    works,
    meta: meta('/', 'Selected work', 'An illustrated portfolio of three buildings in Flanders.', works[0].image)
  }
}
