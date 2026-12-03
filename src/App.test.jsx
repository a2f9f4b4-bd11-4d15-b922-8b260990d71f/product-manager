import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => vi.spyOn(console, 'log').mockImplementation(() => {}))
afterEach(() => vi.restoreAllMocks())

const visibleNames = () =>
  screen.queryAllByRole('listitem').map((li) => li.querySelector('.product-name').textContent)

it('sets document.title', () => {
  render(<App />)
  expect(document.title).toBe('K24DTCN493-NguyenDanhThai')
})

it('user mode hides admin controls', () => {
  render(<App />)
  expect(screen.queryByRole('button', { name: 'Add product' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
  expect(visibleNames()).toEqual(['Laptop', 'Phone', 'Shirt'])
})

it('search filters list', async () => {
  render(<App />)
  await userEvent.type(screen.getByPlaceholderText('Search by name...'), 'shirt')
  expect(visibleNames()).toEqual(['Shirt'])
})

it('admin can add product with new category', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Admin' }))
  const form = screen.getByRole('button', { name: 'Add product' }).closest('form')
  await userEvent.type(within(form).getByLabelText('Name'), 'Book')
  await userEvent.type(within(form).getByLabelText('Price'), '20')
  await userEvent.type(within(form).getByLabelText('Category'), 'Books')
  await userEvent.click(within(form).getByRole('button', { name: 'Add product' }))
  expect(visibleNames()).toContain('Book')
  const filter = screen.getByRole('combobox', { name: 'Category' })
  expect(within(filter).getByRole('option', { name: 'Books' })).toBeInTheDocument()
})

it('stale category resets to All after its last product is deleted', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Admin' }))
  const filter = screen.getByRole('combobox', { name: 'Category' })
  await userEvent.selectOptions(filter, 'Clothing')
  expect(visibleNames()).toEqual(['Shirt'])
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(filter).toHaveValue('All')
  expect(visibleNames()).toEqual(['Laptop', 'Phone'])
})
