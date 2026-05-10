import React from 'react';

const MessageInput = ({ newMessage, setNewMessage, isAnnouncement, setIsAnnouncement, isTeacher, isConnected, onSend }) => (
    <div className="card-footer bg-white border-0 pb-3 pt-2">
        <form onSubmit={onSend}>
            {isTeacher && (
                <div className="form-check mb-2 small ms-2">
                    <input className="form-check-input" type="checkbox" id="annMode" checked={isAnnouncement} onChange={e => setIsAnnouncement(e.target.checked)} />
                    <label className="form-check-label fw-bold text-danger" htmlFor="annMode" style={{ cursor: 'pointer' }}>
                        Announcement Mode
                    </label>
                </div>
            )}
            <div className={`input-group rounded-pill overflow-hidden border ${isAnnouncement ? 'border-danger' : ''}`}>
                <input 
                    type="text" 
                    className="form-control border-0 px-3" 
                    placeholder="Type a message..." 
                    value={newMessage} 
                    onChange={(e) => setNewMessage(e.target.value)}
                    disabled={!isConnected}
                />
                <button 
                    className="btn text-white px-4" 
                    style={{ backgroundColor: isAnnouncement ? '#dc3545' : '#006D5B' }} 
                    type="submit" 
                    disabled={!isConnected || !newMessage.trim()}
                >
                    <i className="fa-solid fa-paper-plane"></i>
                </button>
            </div>
        </form>
    </div>
);

export default MessageInput;