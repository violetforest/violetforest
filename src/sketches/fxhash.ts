// fxhash helpers shared by the ported fxhash pieces.

const ALPHABET = '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ'

/** A random fxhash-style hash: "oo" + 49 base58 characters. */
export function randomFxhash() {
  let hash = 'oo'
  for (let i = 0; i < 49; i++) hash += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  return hash
}

/** fxhash's seeded generator (sfc32), exactly as in its page snippet. */
export function makeFxrand(fxhash: string) {
  const b58dec = (str: string) => [...str].reduce((p, c) => (p * ALPHABET.length + ALPHABET.indexOf(c)) | 0, 0)
  const trunc = fxhash.slice(2)
  const regex = new RegExp('.{' + ((trunc.length / 4) | 0) + '}', 'g')
  let [a, b, c, d] = trunc.match(regex)!.map((h) => b58dec(h))
  return () => {
    a |= 0; b |= 0; c |= 0; d |= 0
    const t = (((a + b) | 0) + d) | 0
    d = (d + 1) | 0
    a = b ^ (b >>> 9)
    b = (c + (c << 3)) | 0
    c = (c << 21) | (c >>> 11)
    c = (c + t) | 0
    return (t >>> 0) / 4294967296
  }
}
