import { useState } from "react"
import "../styles/navbar.scss"

export default function Navbar() {
  const [showNotif, setShowNotif] = useState(false)

  return (
    <header className="top-navbar">

      {/* LEFT SIDE */}
      <div className="nav-left">
        {/* future: page title */}
      </div>

      {/* RIGHT SIDE ICONS */}
      <div className="nav-right">

        {/* Notification */}
        <span
          className="nav-icon"
          onClick={() => setShowNotif(!showNotif)}
        >
          🔔
        </span>

        <span className="nav-icon">📩</span>
        <span className="nav-icon">⚙️</span>

        {/* Profile */}
        <div className="profile-circle">AE</div>

        {/* 🔔 Notification Dropdown */}
        {showNotif && (
          <div className="notification-box">
            <h4>Notifications</h4>

            <div className="notif-tabs">
              <span className="active">All</span>
              <span>Unread</span>
              <span>Announcements</span>
            </div>

            <p className="empty-text">
  You don’t have any notifications yet
</p>

          </div>
        )}

      </div>

    </header>
  )
}
