import Sidebar from "./Sidebar"
import Navbar from "./Navbar"
import "../styles/mainLayout.scss"

export default function MainLayout({ children }) {
  return (
    <div className="main-layout">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT SIDE (Navbar + Page Content) */}
      <div className="right-section">
        <Navbar />

        <div className="main-content">
          {children}
        </div>
      </div>
    </div>
  )
}
