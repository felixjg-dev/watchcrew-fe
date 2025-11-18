import { imdbCategories } from 'app/constants/movieConstatns'
import './categories.scss'
import { useState } from 'react'
import Category from './Category'
import Title from 'ui/components/title/Title'

const Categories = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prevSelected) =>
      prevSelected.includes(category)
        ? prevSelected.filter((c) => c !== category)
        : [...prevSelected, category]
    )
  }

  return (
    <div>
      <Title title="Selecciona al menos dos categorías" />
      <div className="categories">
        {imdbCategories.map((category) => (
          <Category
            key={category}
            category={category}
            isSelected={selectedCategories.includes(category)}
            onToggle={toggleCategory}
          />
        ))}
      </div>
    </div>
  )
}

export default Categories
