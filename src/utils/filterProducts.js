export const ALL = 'All'

export function filterProducts(products, search, category) {
  const query = search.trim().toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) &&
      (category === ALL || p.category === category),
  )
}

export function getCategories(products) {
  return [...new Set(products.map((p) => p.category))]
}
