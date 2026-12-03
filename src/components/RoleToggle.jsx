const ROLES = [
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
]

function RoleToggle({ role, onChange }) {
  return (
    <div className="role-toggle" role="group" aria-label="Role">
      {ROLES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={role === value ? 'active' : ''}
          aria-pressed={role === value}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default RoleToggle
