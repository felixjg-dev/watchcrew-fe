import { Route, Routes } from "react-router-dom"
import Navbar from "ui/components/navbar/Navbar"
import Movies from "./pages/movies/Movies"
import Friends from "./pages/Friends"
import Home from "./pages/home/Home"
import Profile from "./pages/profile/Profile"
import Settings from "./pages/settings/Settings"
import ApiTest from "./pages/ApiTest"
import Auth from "./pages/auth/Auth"
import "./main.css"
import Categories from "./pages/categories/Categories"

const Main = () => {
  return (
    <div className="WC-wrapper">
      <Navbar />
      <main className="WC-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/api-test" element={<ApiTest />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}

export default Main