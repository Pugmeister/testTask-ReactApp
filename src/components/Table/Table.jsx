import { TableRow } from './TableRow'
import './table.css'

export function Table({ data }) {
return (
    <table>
        <thead>
        <tr>
            <th>Имя</th>
            <th>Почта</th>
            <th>Баланс</th>
            <th>Действующий</th>
        </tr>
        </thead>
        <tbody>
        {data.map(node => (
            <TableRow key={node.id} node={node} level={0} />
        ))}
        </tbody>
    </table>
    )
}
