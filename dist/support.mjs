export const repository='https://github.com/hysunnymishra/MetroMitra'
export function coffeeLink(raw=''){
 const match=/^https:\/\/(?:www\.)?buymeacoffee\.com\/([a-zA-Z0-9_-]+)\/?$/.exec(raw.trim())
 return match ? 'https://buymeacoffee.com/'+match[1] : ''
}
