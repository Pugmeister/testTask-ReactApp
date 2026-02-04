import { useState } from 'react'
import { data } from './data/data.js'
import { buildTree } from './utils/buildTree.js'
import { filterTree } from './utils/filterTree.js'
import { sortTree } from './utils/sortTree.js'
import { Table } from './components/Table/Table.jsx'
import './App.css'

export default function App() {
  const [onlyActive, setOnlyActive] = useState(false)
  const [sortBy, setSortBy] = useState('balance')
  const [order, setOrder] = useState('asc')

  let tree = buildTree(data)

  if (onlyActive) {
    tree = filterTree(tree, true)
  }

  tree = sortTree(tree, sortBy, order)

  return (
    <>
      <div className="controls">
  <label className="checkbox">
    <input
      type="checkbox"
      checked={onlyActive}
      onChange={e => setOnlyActive(e.target.checked)}
    />
    Только действующие
  </label>

  <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
    <option value="balance">Баланс</option>
    <option value="email">Почта</option>
  </select>

  <button onClick={() => setOrder(o => o === 'asc' ? 'desc' : 'asc')}>
    {order === 'asc' ? 'По убыванию' : 'По возрастанию'}
  </button>
</div>
      <Table data={tree} />
    </>
  )
}
