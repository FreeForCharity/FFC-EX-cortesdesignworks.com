const root = new URL('.', document.currentScript.src)
const results = new URL('search/', root)
const query = new URLSearchParams(location.search).get('s')
document.documentElement.classList.add('js')

if (query !== null && location.pathname === root.pathname) {
  results.searchParams.set('s', query)
  location.replace(results)
}

document.addEventListener('submit', (event) => {
  const form = event.target
  if (!(form instanceof HTMLFormElement) || form.method !== 'get') return
  const input = form.elements.namedItem('s')
  if (!(input instanceof HTMLInputElement)) return
  event.preventDefault()
  results.searchParams.set('s', input.value)
  location.assign(results)
})

if (location.pathname === results.pathname && query !== null) {
  const title = document.querySelector('#main-content h1')
  title.textContent = title.dataset.pattern.replace('{query}', () => query)
  document.title = document.querySelector('title').dataset.pattern.replace('{query}', () => query)
  const terms = query.toLowerCase().trim().split(/\s+/)
  const matches = [...document.querySelectorAll('article[data-search-text]')].filter((article) => {
    const text =
      article.querySelector('h2').textContent.toLowerCase() + ' ' + article.dataset.searchText
    const match = terms.every((term) => text.includes(term))
    if (!match) article.remove()
    return match
  })
  if (matches.length) {
    const listing = document.querySelector('.et_pb_ajax_pagination_container')
    listing.querySelector('.entry').remove()
    const titleMatch = (article) =>
      article.querySelector('h2').textContent.toLowerCase().includes(query.toLowerCase())
    matches.sort((left, right) => Number(titleMatch(right)) - Number(titleMatch(left)))
    listing.append(...matches)
  }
  document.querySelector('.et_pb_ajax_pagination_container').hidden = false
}
