import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('/vite.svg', () => ({ default: '/vite.svg' }))

import App from './App'

describe('App', () => {
  it('renders the Vite and React starter content', () => {
    const markup = renderToStaticMarkup(<App />)

    expect(markup).toContain('<h1>Vite + React</h1>')
    expect(markup).toContain('count is 0')
  })
})
