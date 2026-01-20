import "../styles/chat.scss"

export default function Chat() {
  return (
    <div className="chat-layout">

      {/* CONTACT LIST */}
      <div className="chat-list">
        <input className="search" placeholder="Search contacts..." />
        <div className="empty">No contacts found</div>
      </div>

      {/* CHAT WINDOW */}
      <div className="chat-window">
        <div className="empty-chat">
          <div className="icon">✈️</div>
          <h3>Select a conversation</h3>
          <p>Choose a contact to start chatting</p>
        </div>
      </div>

    </div>
  )
}
