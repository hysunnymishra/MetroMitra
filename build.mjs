import {readFileSync,writeFileSync} from 'node:fs'
import {coffeeLink} from './dist/support.mjs'

// Only a public profile link is written into the static page.
const value=(process.env.BUY_ME_A_COFFEE_URL ?? 'https://buymeacoffee.com/imsunnymishra').trim()
const url=coffeeLink(value)
if(value&&!url)throw Error('Use the complete public Buy Me a Coffee profile URL, without query parameters.')
const file='dist/index.html'
const html=readFileSync(file,'utf8')
const slot=/<!-- coffee:start -->[\s\S]*?<!-- coffee:end -->/
if(!slot.test(html))throw Error('Missing support link slot')
const link=url?`<a class="supportLink coffee" href="${url}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M7 2v3m4-3v3m4-3v3"/></svg> Buy Me a Coffee</a>`:''
writeFileSync(file,html.replace(slot,'<!-- coffee:start -->'+link+'<!-- coffee:end -->'))
