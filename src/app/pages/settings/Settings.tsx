import { useState } from 'react'
import Title from 'ui/components/title/Title'
import './settings.scss'

interface SettingsData {
  emailNotifications: boolean
  pushNotifications: boolean
  weeklyDigest: boolean
  friendRequests: boolean
  movieRecommendations: boolean
  language: string
  theme: string
  privateProfile: boolean
  showWatchlist: boolean
}

const Settings = () => {
  const [settings, setSettings] = useState<SettingsData>({
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    friendRequests: true,
    movieRecommendations: true,
    language: 'en',
    theme: 'light',
    privateProfile: false,
    showWatchlist: true
  })

  const handleToggle = (key: keyof SettingsData) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Updated settings:', settings)
    // TODO: Implement API call to save settings
  }

  const handleDeleteAccount = () => {
    if (globalThis.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Delete account')
      // TODO: Implement account deletion
    }
  }

  return (
    <div className="settings-page">
      <Title title="Settings" />

      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="settings-section">
          <h2>Notifications</h2>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="emailNotifications">Email Notifications</label>
              <p className="setting-description">Receive email updates about your account</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle email notifications">
              <input
                type="checkbox"
                id="emailNotifications"
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="pushNotifications">Push Notifications</label>
              <p className="setting-description">Receive push notifications on your device</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle push notifications">
              <input
                type="checkbox"
                id="pushNotifications"
                checked={settings.pushNotifications}
                onChange={() => handleToggle('pushNotifications')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="weeklyDigest">Weekly Digest</label>
              <p className="setting-description">Get a weekly summary of your friends' activities</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle weekly digest">
              <input
                type="checkbox"
                id="weeklyDigest"
                checked={settings.weeklyDigest}
                onChange={() => handleToggle('weeklyDigest')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="friendRequests">Friend Requests</label>
              <p className="setting-description">Notify me when I receive friend requests</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle friend requests notifications">
              <input
                type="checkbox"
                id="friendRequests"
                checked={settings.friendRequests}
                onChange={() => handleToggle('friendRequests')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="movieRecommendations">Movie Recommendations</label>
              <p className="setting-description">Get personalized movie suggestions</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle movie recommendations">
              <input
                type="checkbox"
                id="movieRecommendations"
                checked={settings.movieRecommendations}
                onChange={() => handleToggle('movieRecommendations')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h2>Preferences</h2>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="language">Language</label>
              <p className="setting-description">Choose your preferred language</p>
            </div>
            <select
              id="language"
              name="language"
              value={settings.language}
              onChange={handleSelectChange}
              className="setting-select"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="it">Italian</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="theme">Theme</label>
              <p className="setting-description">Choose your display theme</p>
            </div>
            <select
              id="theme"
              name="theme"
              value={settings.theme}
              onChange={handleSelectChange}
              className="setting-select"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Privacy</h2>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="privateProfile">Private Profile</label>
              <p className="setting-description">Only friends can see your profile</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle private profile">
              <input
                type="checkbox"
                id="privateProfile"
                checked={settings.privateProfile}
                onChange={() => handleToggle('privateProfile')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="showWatchlist">Show Watchlist</label>
              <p className="setting-description">Make your watchlist visible to friends</p>
            </div>
            <label className="toggle-switch" aria-label="Toggle show watchlist">
              <input
                type="checkbox"
                id="showWatchlist"
                checked={settings.showWatchlist}
                onChange={() => handleToggle('showWatchlist')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section danger-zone">
          <h2>Danger Zone</h2>

          <div className="danger-action">
            <div>
              <h3>Delete Account</h3>
              <p>Permanently delete your account and all associated data</p>
            </div>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Settings
          </button>
          <button type="button" className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Settings
