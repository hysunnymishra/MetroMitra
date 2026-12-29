import {readFileSync,writeFileSync} from 'node:fs'
import {coffeeLink} from '../dist/support.mjs'

// Only a public profile link is written into the static page.
const value=(process.env.BUY_ME_A_COFFEE_URL ?? 'https://www.buymeacoffee.com/imsunnymishra').trim()
const url=coffeeLink(value)
if(value&&!url)throw Error('Use the complete public Buy Me a Coffee profile URL, without query parameters.')
const file='dist/index.html'
const html=readFileSync(file,'utf8')
const slot=/<!-- coffee:start -->[\s\S]*?<!-- coffee:end -->/
if(!slot.test(html))throw Error('Missing support link slot')
const link=url?`<a class="supportLink coffee" href="${url}" target="_blank" rel="noopener noreferrer"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="217" height="60" referrerpolicy="no-referrer"></a>`:''
writeFileSync(file,html.replace(slot,'<!-- coffee:start -->'+link+'<!-- coffee:end -->'))
