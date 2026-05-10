import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import styles from './ChatBox.module.css';
import useAuth from '../../hooks/useAuth';
import chatService from '../../services/chatService';
import botIcon from '../../assets/images/chatbot.jpg'; // Trỏ đúng đường dẫn ảnh của bạn

const ChatBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
    { 
        sender: 'bot', 
        text: "Hello! I'm BTEC AI Assistant. How can I help you today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
]);
    const [loading, setLoading] = useState(false); 
    const { user } = useAuth();
    const chatBodyRef = useRef(null);

    // Tự động cuộn xuống khi có tin nhắn mới
    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMsg = { sender: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const answer = await chatService.askGemini(input, user?.role);
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: answer, 
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: "Sorry, I'm having trouble connecting to the server. Please try again later! \n\n (Rất tiếc, tôi đang gặp sự cố kết nối với máy chủ. Vui lòng thử lại sau!)",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            }]);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className={`${styles.chatbotContainer} ${user?.role === 'teacher' ? styles.teacherTheme : ''}`}>
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.chatHeader}>
                        <div className={styles.headerInfo}>
                            <img src={botIcon} alt="Bot" className={styles.headerAvatar} />
                            <div>
                                <div className={styles.headerTitle}>BTEC AI Support</div>
                                <div className={styles.onlineStatus}>● Online</div>
                            </div>
                        </div>
                        <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>—</button>
                    </div>
                    
                    <div className={styles.chatBody} ref={chatBodyRef}>
                        {messages.map((m, i) => (
                            <div key={i} className={m.sender === 'user' ? styles.userRow : styles.botRow}>
                                {m.sender === 'bot' && <img src={botIcon} alt="Bot" className={styles.msgAvatar} />}
                                <div className={styles.msgContent}>
                                    <div className={styles.msgBubble}>
                                        <ReactMarkdown>{m.text}</ReactMarkdown>
                                    </div>
                                    <span className={styles.msgTime}>{m.time}</span>
                                </div>
                                {m.sender === 'user' && <div className={styles.userAvatarIcon}><i className="fa-solid fa-user"></i></div>}
                            </div>
                        ))}

                        {loading && (
                            <div className={styles.botRow}>
                                <img src={botIcon} alt="Bot" className={styles.msgAvatar} />
                                <div className={`${styles.msgBubble} ${styles.typing}`}>
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className={styles.chatFooter}>
                        <input 
                            placeholder="Type your message here..."
                            value={input} 
                            onChange={(e) => setInput(e.target.value)} 
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button onClick={handleSend} className={styles.sendBtn} disabled={loading}>
                            <i className="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            )}

            <button className={styles.chatToggleBtn} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <i className="fa-solid fa-xmark"></i> : <img src={botIcon} alt="Open Chat" className={styles.toggleImg} />}
            </button>
        </div>
    );
};

export default ChatBox;