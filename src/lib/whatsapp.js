import { site } from '../data'

// Number ko wa.me format me badalta hai: sirf digits, aur 03xx ko 92 3xx
export function toWaNumber(phone = '') {
  let d = phone.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('0')) d = '92' + d.slice(1)
  return d
}

export const waLink = (message) => `https://wa.me/${toWaNumber(site.phone)}?text=${encodeURIComponent(message)}`
