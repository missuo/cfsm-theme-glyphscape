import { describe, expect, it } from 'vitest'
import { parseAffUrl } from './cfsmAdapter'

describe('purchase link', () => {
  it('is none when the hub sends nothing (upstream hubs) or an empty string', () => {
    expect(parseAffUrl(undefined)).toBe('')
    expect(parseAffUrl('')).toBe('')
    expect(parseAffUrl('   ')).toBe('')
  })

  it('keeps an absolute http(s) link, trimmed', () => {
    expect(parseAffUrl(' https://example.com/aff.php?aff=1 ')).toBe('https://example.com/aff.php?aff=1')
    expect(parseAffUrl('http://example.com')).toBe('http://example.com/')
  })

  it('drops anything a card must not open: other schemes and relative links', () => {
    expect(parseAffUrl('javascript:alert(1)')).toBe('')
    expect(parseAffUrl('data:text/html,hi')).toBe('')
    expect(parseAffUrl('/aff.php?aff=1')).toBe('')
    expect(parseAffUrl('example.com')).toBe('')
  })
})
