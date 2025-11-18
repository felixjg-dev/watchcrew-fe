import { useState } from 'react'
import Title from 'ui/components/title/Title'
import './profile.scss'

interface ProfileData {
  name: string
  surname: string
  photo: string
  categories: string[]
}

const Profile = () => {
  const [profileData, setProfileData] = useState<ProfileData>({
    name: '',
    surname: '',
    photo: '',
    categories: []
  })

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [photoPreview, setPhotoPreview] = useState<string>('')

  const availableCategories = [
    'Action',
    'Adventure',
    'Comedy',
    'Drama',
    'Fantasy',
    'Horror',
    'Mystery',
    'Romance',
    'Sci-Fi',
    'Thriller'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setPhotoPreview(result)
        setProfileData(prev => ({
          ...prev,
          photo: result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category)
      } else {
        return [...prev, category]
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const updatedProfile = {
      ...profileData,
      categories: selectedCategories
    }
    console.log('Updated profile:', updatedProfile)
    // TODO: Implement API call to save profile
  }

  return (
    <div className="profile-page">
      <Title title="Edit Profile" />
      
      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h2>Personal Information</h2>
          
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={profileData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="surname">Surname</label>
            <input
              type="text"
              id="surname"
              name="surname"
              value={profileData.surname}
              onChange={handleInputChange}
              placeholder="Enter your surname"
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Profile Photo</h2>
          
          <div className="form-group photo-upload">
            <label htmlFor="photo">Upload Photo</label>
            <input
              type="file"
              id="photo"
              name="photo"
              accept="image/*"
              onChange={handlePhotoChange}
            />
            {photoPreview && (
              <div className="photo-preview">
                <img src={photoPreview} alt="Profile preview" />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h2>Favorite Categories</h2>
          
          <div className="categories-grid">
            {availableCategories.map(category => (
              <button
                key={category}
                type="button"
                className={`category-chip ${selectedCategories.includes(category) ? 'selected' : ''}`}
                onClick={() => handleCategoryToggle(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
          <button type="button" className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Profile
