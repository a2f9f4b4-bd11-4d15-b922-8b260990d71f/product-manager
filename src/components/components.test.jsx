import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RoleToggle from './RoleToggle'
import SearchBar from './SearchBar'
import CategoryFilter from './CategoryFilter'
import ProductList from './ProductList'
import ProductItem from './ProductItem'

const laptop = { id: 1, name: 'Laptop', price: 1500, category: 'Electronics' }

it('RoleToggle calls onChange with admin', async () => {
  const onChange = vi.fn()
  render(<RoleToggle role="user" onChange={onChange} />)
  expect(screen.getByRole('button', { name: 'User' })).toHaveAttribute('aria-pressed', 'true')
  await userEvent.click(screen.getByRole('button', { name: 'Admin' }))
  expect(onChange).toHaveBeenCalledWith('admin')
})

it('SearchBar calls onChange with typed text', async () => {
  const onChange = vi.fn()
  render(<SearchBar value="" onChange={onChange} />)
  await userEvent.type(screen.getByPlaceholderText('Search by name...'), 'a')
  expect(onChange).toHaveBeenCalledWith('a')
})

it('CategoryFilter lists All + categories', () => {
  render(<CategoryFilter categories={['Electronics', 'Clothing']} value="All" onChange={() => {}} />)
  const options = screen.getAllByRole('option').map((o) => o.textContent)
  expect(options).toEqual(['All', 'Electronics', 'Clothing'])
  expect(screen.getByLabelText('Category')).toHaveValue('All')
})

it('ProductList shows empty message', () => {
  render(<ProductList products={[]} isAdmin={false} onDelete={() => {}} />)
  expect(screen.getByText('No products found')).toBeInTheDocument()
})

it('ProductItem hides Delete for user', () => {
  render(<ProductItem product={laptop} isAdmin={false} onDelete={() => {}} />)
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
})

it('ProductItem shows Delete for admin and calls onDelete with id', async () => {
  const onDelete = vi.fn()
  render(<ProductItem product={laptop} isAdmin onDelete={onDelete} />)
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(onDelete).toHaveBeenCalledWith(1)
})

it('ProductItem formats price', () => {
  render(<ProductItem product={laptop} isAdmin={false} onDelete={() => {}} />)
  expect(screen.getByText('$1,500')).toBeInTheDocument()
  expect(screen.getByText('Electronics')).toBeInTheDocument()
})

it('ProductItem shows cents instead of rounding', () => {
  render(<ProductItem product={{ ...laptop, price: 19.99 }} isAdmin={false} onDelete={() => {}} />)
  expect(screen.getByText('$19.99')).toBeInTheDocument()
})
