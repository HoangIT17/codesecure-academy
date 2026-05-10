import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client/dist/sockjs';
import { 
    fetchChatRoomHistory, 
    addRoomMessage, 
    setRoomConnectionStatus, 
    clearRoomMessages 
} from '../../../redux/slices/chatRoomSlice';

import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const ChatRoom = ({ classId, currentUser }) => {
    const dispatch = useDispatch();
    const { messages, isConnected, loading } = useSelector((state) => state.chatRoom);
    const [newMessage, setNewMessage] = useState("");
    const [isAnnouncement, setIsAnnouncement] = useState(false);
    
    const stompClientRef = useRef(null);
    const messagesEndRef = useRef(null);
    const isTeacher = currentUser?.role === 'ROLE_TEACHER';

    useEffect(() => {
        if (!classId) return;

        // 1. Reset tin nhắn cũ và tải lịch sử tin nhắn của ClassId chuẩn
        dispatch(clearRoomMessages());
        dispatch(fetchChatRoomHistory({ classId }));

        // 2. Cấu hình WebSocket Endpoint
        const SOCKET_URL = `${import.meta.env.VITE_API_BASE_URL.replace('/v1', '')}/ws`;
        
        const client = new Client({
            webSocketFactory: () => new SockJS(SOCKET_URL),
            connectHeaders: { 
                Authorization: `Bearer ${localStorage.getItem('accessToken')}` 
            },
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            
            onConnect: () => {
                dispatch(setRoomConnectionStatus(true));
                
                // Subscribe vào kênh Chat chung của lớp
                client.subscribe(`/topic/classes/${classId}/chat`, (m) => {
                    dispatch(addRoomMessage(JSON.parse(m.body)));
                });

                // Subscribe vào kênh Thông báo (Announcement)
                client.subscribe(`/topic/classes/${classId}/announcements`, (m) => {
                    dispatch(addRoomMessage(JSON.parse(m.body)));
                });
            },
            onDisconnect: () => {
                dispatch(setRoomConnectionStatus(false));
            },
            onStompError: (frame) => {
                console.error('Broker reported error: ' + frame.headers['message']);
                console.error('Additional details: ' + frame.body);
            }
        });

        client.activate();
        stompClientRef.current = client;

        // Cleanup: Ngắt kết nối khi thoát khỏi phòng chat
        return () => {
            if (stompClientRef.current) {
                stompClientRef.current.deactivate();
            }
        };
    }, [classId, dispatch]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !isConnected) return;

        // Gửi tin nhắn qua STOMP
        stompClientRef.current.publish({
            destination: "/app/chat.sendMessage",
            body: JSON.stringify({
                classId, // ID Classroom (7, 8, 9...)
                senderId: currentUser.id,
                senderName: currentUser.fullName,
                content: newMessage,
                type: isAnnouncement && isTeacher ? "ANNOUNCEMENT" : "CHAT"
            })
        });

        setNewMessage("");
        setIsAnnouncement(false);
    };

    return (
        <div 
            className="card shadow-sm border-0 d-flex flex-column animate__animated animate__fadeIn" 
            style={{ height: '600px', borderRadius: '15px', overflow: 'hidden' }}
        >
            {/* Header hiển thị trạng thái kết nối */}
            <ChatHeader isConnected={isConnected} />
            
            {/* Danh sách tin nhắn */}
            <MessageList 
                messages={messages} 
                loading={loading} 
                currentUserId={currentUser.id} 
                scrollRef={messagesEndRef} 
            />
            
            {/* Ô nhập liệu và nút gửi */}
            <MessageInput 
                newMessage={newMessage} 
                setNewMessage={setNewMessage}
                isAnnouncement={isAnnouncement}
                setIsAnnouncement={setIsAnnouncement}
                isTeacher={isTeacher}
                isConnected={isConnected}
                onSend={handleSendMessage}
            />
        </div>
    );
};

export default ChatRoom;