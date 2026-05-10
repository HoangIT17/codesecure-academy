import React from 'react';
import Navbar from '../components/common/Navbar'; // Giả sử bạn có Navbar
import Footer from '../components/common/Footer';
import ChatBox from '../components/specific/ChatBox';
import styles from './MainLayout.module.css'; // Nếu bạn dùng module CSS cho layout

const MainLayout = ({ children }) => {
    return (
        <div className={styles.layoutWrapper}>
            <Navbar />
            
            <main className={styles.mainContent}>
                {children} 
            </main>

            <Footer />

            {/* 🤖 Chatbot AI Assistant nằm ở đây */}
            {/* Nó sẽ luôn nổi ở góc phải màn hình trên mọi trang dùng MainLayout */}
            <ChatBox />
        </div>
    );
};

export default MainLayout;