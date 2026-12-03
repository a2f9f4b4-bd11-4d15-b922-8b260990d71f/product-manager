import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProductForm from './ProductForm'

async function fill({ name, price, category }) {
  if (name) await userEvent.type(screen.getByLabelText('Name'), name)
  if (price) await userEvent.type(screen.getByLabelText('Price'), price)
  if (category) await userEvent.type(screen.getByLabelText('Category'), category)
  await userEvent.click(screen.getByRole('button', { name: 'Add product' }))
}

it('submits trimmed values with numeric price and clears inputs', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ name: ' Book ', price: '20', category: 'Books' })
  expect(onAdd).toHaveBeenCalledWith({ name: 'Book', price: 20, category: 'Books' })
  expect(screen.getByLabelText('Name')).toHaveValue('')
  expect(screen.getByLabelText('Price')).toHaveValue(null)
  expect(screen.getByLabelText('Category')).toHaveValue('')
})

it('rejects empty name', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ price: '20', category: 'Books' })
  expect(screen.getByRole('alert')).toHaveTextContent('Name is required')
  expect(onAdd).not.toHaveBeenCalled()
})

it('rejects price of 0', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ name: 'Book', price: '0', category: 'Books' })
  expect(screen.getByRole('alert')).toHaveTextContent('Price must be greater than 0')
  expect(onAdd).not.toHaveBeenCalled()
})

it('rejects empty price', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ name: 'Book', category: 'Books' })
  expect(screen.getByRole('alert')).toHaveTextContent('Price must be greater than 0')
  expect(onAdd).not.toHaveBeenCalled()
})

it('rejects empty category', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ name: 'Book', price: '20', category: '   ' })
  expect(screen.getByRole('alert')).toHaveTextContent('Category is required')
  expect(onAdd).not.toHaveBeenCalled()
})

it('rejects the reserved category name All', async () => {
  const onAdd = vi.fn()
  render(<ProductForm onAdd={onAdd} />)
  await fill({ name: 'Book', price: '20', category: ' all ' })
  expect(screen.getByRole('alert')).toHaveTextContent('"All" is reserved, please choose another category')
  expect(onAdd).not.toHaveBeenCalled()
})
