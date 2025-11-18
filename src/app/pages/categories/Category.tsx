interface CategoryProps {
  category: string
  isSelected: boolean
  onToggle: (category: string) => void
}

const Category = ({
  category,
  isSelected,
  onToggle
}: CategoryProps) => {
  return (
    <button
      className={`category-button ${isSelected ? 'category-selected' : ''}`}
      onClick={() => onToggle(category)}
    >
      {category}
    </button>
  )
}

export default Category