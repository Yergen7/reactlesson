type Props = {
  categories: string[]
  selected: string
  onSelect: (category: string) => void
}

export default function CategoryButtons({ categories, selected, onSelect }: Props) {
  return (
    <nav className="categories" aria-label="Категории">
      {categories.map((category) => (
        <button
          key={category}
          className="categories__button"
          type="button"
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </nav>
  )
}
