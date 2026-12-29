import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const output = file => readFileSync('dist/client/' + file, 'utf8')
const page = (path = '') => output(path + 'index.html')
const sitemap = output('sitemap.xml')

const styles = output('style.css')
assert.ok(styles.includes('prefers-reduced-motion:no-preference'))
assert.ok(styles.includes('@view-transition'))
assert.match(page(), /href="\/_kiem\/[^"]+\.css"/)
for (const slug of ['plinth', 'fold', 'tide']) {
  const html = page('work/' + slug + '/')
  const shared = 'src="/' + slug + '.svg" class="' + slug + '"'
  assert.ok(page().includes(shared))
  assert.ok(html.includes(shared))
  assert.ok(html.includes('href="/#' + slug + '"'))
  assert.ok(styles.includes('view-transition-name:' + slug))
  assert.ok(sitemap.includes('/work/' + slug + '/'))
}
