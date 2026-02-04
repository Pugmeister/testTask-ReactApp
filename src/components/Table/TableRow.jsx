import { useState } from 'react'

export function TableRow({ node, level }) {
    const [open, setOpen] = useState(false)
    const hasChildren = node.children && node.children.length > 0

return (
    <>
        <tr>
            <td style={{ paddingLeft: level * 20 }}>
            {hasChildren && (
                <button
                onClick={() => setOpen(prev => !prev)}
                style={{
                marginRight: 8,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontWeight: 'bold',
                }}
                aria-label={open ? 'Collapse row' : 'Expand row'}
                >
            {open ? '−' : '+'}
                </button>
            )}
            {node.name}
            </td>

        <td>{node.email}</td>
        <td>{node.balance}</td>
        <td>{node.isActive ? 'Да' : 'Нет'}</td>
        </tr>

        {open &&
        hasChildren &&
        node.children.map(child => (
            <TableRow
            key={child.id}
            node={child}
            level={level + 1}
            />
        ))}
    </>
    )
}