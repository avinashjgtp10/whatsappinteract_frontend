import "../styles/chat.scss"

export default function Chat() {
  return (
    <div className="chat-layout">

      {/* LEFT : CONTACT LIST */}
      <div className="chat-list">

        {/* SEARCH */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search contacts..."
          />
        </div>

        {/* EMPTY CONTACT STATE */}
        <div className="empty-contacts">
          <div className="icon">👤</div>
          <p>No contacts found</p>
        </div>

      </div>

      {/* RIGHT : CHAT WINDOW */}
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
