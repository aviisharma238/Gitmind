import RobotIcon from './RobotIcon';

export default function Message({ role, content, status, userAvatar }) {
  return (
    <div className={`message message-${role}`}>
      <div className="message-avatar">
        {role === 'user' ? (
          userAvatar ? (
            <img src={userAvatar} alt="User" className="user-avatar-img" />
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          )
        ) : (
          <RobotIcon size="small" />
        )}
      </div>
      <div className="message-content">
        {status === 'thinking' ? (
          <div className="message-status thinking">
            <span className="status-dot"></span>
            Thinking...
          </div>
        ) : status === 'running' ? (
          <div className="message-status running">
            <span className="status-spinner"></span>
            Running command...
          </div>
        ) : content ? (
          content
        ) : (
          <div className="message-loading">
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
          </div>
        )}
      </div>
    </div>
  );
}
