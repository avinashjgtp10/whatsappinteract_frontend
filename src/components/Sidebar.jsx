import { NavLink } from "react-router-dom"
import { useState } from "react"
import "../styles/sidebar.scss"

export default function Sidebar() {
  const [open, setOpen] = useState(true) // default expanded

  return (
    <aside className={`sidebar ${open ? "expanded" : "collapsed"}`}>
      
      {/* Logo / Toggle */}
      <h2 className="logo" onClick={() => setOpen(!open)}>
        {open ? "Whatomate" : "WM"}
      </h2>

      <nav>
        <NavLink to="/" end className="menu">
          📊 {open && "Dashboard"}
        </NavLink>

        <NavLink to="/chat" className="menu">
          💬 {open && "Chat"}
        </NavLink>

        <NavLink to="/chatbot" className="menu">
          🤖 {open && "Chatbot"}
        </NavLink>

        <NavLink to="/transfers" className="menu">
          🔁 {open && "Transfers"}
        </NavLink>

        <NavLink to="/analytics" className="menu">
          📈 {open && "Agent Analytics"}
        </NavLink>

        <NavLink to="/templates" className="menu">
          🧾 {open && "Templates"}
        </NavLink>

        <NavLink to="/flows" className="menu">
          🔄 {open && "Flows"}
        </NavLink>

        <NavLink to="/campaigns" className="menu">
          📣 {open && "Campaigns"}
        </NavLink>

        <NavLink to="/settings" className="menu">
          ⚙️ {open && "Settings"}
        </NavLink>
      </nav>
    </aside>
  )
}
