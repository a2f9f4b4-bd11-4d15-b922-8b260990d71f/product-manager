import RoleToggle from './RoleToggle'

function Header({ role, onRoleChange }) {
  return (
    <header className="header">
      <h1>Product Manager</h1>
      <RoleToggle role={role} onChange={onRoleChange} />
    </header>
  )
}

export default Header
