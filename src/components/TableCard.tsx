import type { Table } from '../data/tables'

const priceFormat = new Intl.NumberFormat('ru-RU')

function TableDrawing({ shape, color }: Pick<Table, 'shape' | 'color'>) {
  return (
    <svg className="card__image" viewBox="0 0 200 120" aria-hidden="true">
      <g stroke={color} strokeWidth="7" strokeLinecap="round">
        <path d="M52 55 L44 104 M148 55 L156 104" />
        <path d="M72 55 L70 92 M128 55 L130 92" opacity="0.6" />
      </g>
      {shape === 'round' ? (
        <ellipse cx="100" cy="48" rx="72" ry="18" fill={color} />
      ) : (
        <rect x="24" y="38" width="152" height="20" rx="4" fill={color} />
      )}
    </svg>
  )
}

export default function TableCard({ table }: { table: Table }) {
  return (
    <article className="card">
      <TableDrawing shape={table.shape} color={table.color} />
      <div className="card__body">
        <p className="card__category">{table.category}</p>
        <h2 className="card__title">{table.name}</h2>
        <p>{table.description}</p>
        <p className="card__specs">
          {table.material} · {table.size}
        </p>
        <p className="card__price">{priceFormat.format(table.price)} ₸</p>
        <button className="card__button" type="button" disabled={!table.inStock}>
          {table.inStock ? 'В корзину' : 'Нет в наличии'}
        </button>
      </div>
    </article>
  )
}
