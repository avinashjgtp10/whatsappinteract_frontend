import { NavLink } from "react-router-dom"
import "../styles/sidebar.scss"

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Whatomate</h2>

      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/chat">Chat</NavLink>
        <NavLink to="/chatbot">Chatbot</NavLink>
        <NavLink to="/transfers">Transfers</NavLink>
        <NavLink to="/analytics">Agent Analytics</NavLink>
        <NavLink to="/templates">Templates</NavLink>
        <NavLink to="/flows">Flows</NavLink>
        <NavLink to="/campaign/new">Campaigns</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </aside>
  )
}
