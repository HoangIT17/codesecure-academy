A Highly Secure Online Learning System with Browser Locking and AI Integration
CodeSecure Academy is a highly secure online learning and testing ecosystem designed using a Stateless Architecture model. The project focuses on the core computing within this mechanism, utilizing Browser Locking and optimizing the user experience through the Gemini AI Chatbot.

🛡️ Core Security Features
Authentication & Authorization: Uses JWT (Stateless) combined with Spring Security and Redis (for Token Blacklist management).

Proctoring Engine: Real-time anti-cheating mechanism using page rendering API and full-screen API (Rule 3 Write – Automatic re-submission in case of violation).

Data Encryption: \* AES-256: Encrypts sensitive data (ID card, phone number) directly within the database.

RSA: Numerical character set for authenticated PDF output.

BCrypt: Password hashing with a Cost Factor of 12.

Transaction security: VNPay integration with HMAC-SHA512 digital signature.

Network protection: Implementation of Rate Limiting (Token Grouping) and OWASP Top 10 standard handshake.

🚀 Key Technologies
Backend: Java 17, Spring Boot, Spring Security, Hibernate, Maven.

User Interface: ReactJS, Redux Toolkit, Bootstrap.

Database: MySQL (Memory), Redis (Caching & Rate Limiting).

Real-time: WebSocket + STOMP (Group Chat & Forums).

AI: Google Gemini API integration.

⚙️ Main Modules
Browser Locking: Blocks copy/paste, right-click, detects tab switching or full-screen exit.

Hybrid Identity Management: Manage 3 roles (Administrator, Teacher, Student) with 2-factor authentication (2FA) via Email OTP.

Real-time Communication: Secure discussion forums and classroom chat via TLS protocol.

E-commerce: Automated course purchase and activation process through electronic payment gateways.
