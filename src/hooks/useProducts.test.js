import { renderHook, act } from '@testing-library/react'
import { useProducts } from './useProducts'

describe('useProducts', () => {
  afterEach(() => vi.restoreAllMocks())

  it('starts with the 3 seed products', () => {
    const { result } = renderHook(() => useProducts())
    expect(result.current.products).toHaveLength(3)
    expect(result.current.products[0]).toEqual({ id: 1, name: 'Laptop', price: 1500, category: 'Electronics' })
  })

  it('addProduct assigns next id and numeric price', () => {
    const { result } = renderHook(() => useProducts())
    act(() => result.current.addProduct({ name: 'Book', price: '20', category: 'Books' }))
    expect(result.current.products.at(-1)).toEqual({ id: 4, name: 'Book', price: 20, category: 'Books' })
  })

  it('deleteProduct removes by id', () => {
    const { result } = renderHook(() => useProducts())
    act(() => result.current.deleteProduct(2))
    expect(result.current.products.map((p) => p.id)).toEqual([1, 3])
  })

  it('id is 1 after deleting everything', () => {
    const { result } = renderHook(() => useProducts())
    act(() => [1, 2, 3].forEach((id) => result.current.deleteProduct(id)))
    act(() => result.current.addProduct({ name: 'Pen', price: 2, category: 'Office' }))
    expect(result.current.products).toEqual([{ id: 1, name: 'Pen', price: 2, category: 'Office' }])
  })

  it('logs on mount and on every change', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const { result } = renderHook(() => useProducts())
    expect(log).toHaveBeenLastCalledWith('[Products changed]', expect.any(Array))
    expect(log.mock.lastCall[1]).toHaveLength(3)
    act(() => result.current.deleteProduct(1))
    expect(log.mock.lastCall[0]).toBe('[Products changed]')
    expect(log.mock.lastCall[1]).toHaveLength(2)
  })
})
