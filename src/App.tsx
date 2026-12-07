import { useState } from 'react'
import CategoryButtons from './components/CategoryButtons'
import TableCard from './components/TableCard'
import { tables } from './data/tables'

const ALL = 'Все'
const categories = [ALL, ...new Set(tables.map((table) => table.category))]

export default function App() {
  const [selected, setSelected] = useState(ALL)
  const visibleTables =
    selected === ALL ? tables : tables.filter((table) => table.category === selected)

  return (
    <main className="page">
      <header className="page__header">
        <h1>Магазин столов</h1>
        <p>Столы для дома и офиса</p>
      </header>
      <CategoryButtons categories={categories} selected={selected} onSelect={setSelected} />
      <div className="catalog">
        {visibleTables.map((table) => (
          <TableCard key={table.id} table={table} />
        ))}
      </div>
    </main>
  )
}
