# TapTap - Simple E-Wallet System

A static web application that simulates basic e-wallet functionality similar to GCash. This is a school project demo system, not for real financial use.

## 🎯 Features

### 1. Login System
- Dummy authentication with hardcoded accounts
- Clean, modern login interface
- Demo accounts provided for testing

### 2. Dashboard
- Welcome message with user name
- Current balance display (default: ₱1,000.00)
- Quick access buttons for main features
- Logout functionality

### 3. Send Money
- Input receiver name and amount
- Balance validation
- Transaction recording
- Real-time balance updates

### 4. Cash In
- Add funds to wallet
- Transaction recording
- Real-time balance updates

### 5. Transaction History
- Complete list of all transactions
- Date and time stamps
- Transaction type indicators (Send/Cash In)
- Amount details with color coding

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, but recommended)

### Installation

1. **Download/Clone the project**
   ```bash
   git clone <repository-url>
   cd taptap
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for better experience:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     
     # Using PHP (if you have XAMPP)
     php -S localhost:8000
     ```

3. **Access the application**
   - Navigate to `http://localhost:8000` (if using server)
   - Or directly open `index.html` file

## 👤 Demo Accounts

| Username | Password | Name |
|----------|----------|------|
| user | 1234 | Juan Dela Cruz |
| admin | admin | Admin User |

## 🎨 Design Features

- **GCash-inspired theme**: Blue and white color scheme
- **Responsive design**: Works on mobile and desktop
- **Modern UI**: Clean, card-based layout
- **Smooth animations**: Page transitions and hover effects
- **User-friendly**: Intuitive navigation and feedback

## 💾 Data Storage

- Uses browser's `localStorage` for data persistence
- Balance and transactions are saved automatically
- Data persists between browser sessions
- No external database required

## 📱 Mobile Compatibility

The application is fully responsive and works well on:
- Mobile phones (iOS/Android)
- Tablets
- Desktop computers

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: localStorage API
- **Design**: Responsive CSS with flexbox/grid
- **Icons**: Emoji icons for universal compatibility

## 📋 Project Structure

```
taptap/
├── index.html          # Main HTML file with all pages
├── styles.css          # Complete styling with GCash theme
├── script.js           # All JavaScript functionality
└── README.md           # This documentation file
```

## 🎓 Educational Purpose

This project demonstrates:
- Frontend web development concepts
- JavaScript DOM manipulation
- Local storage usage
- Responsive design principles
- User authentication simulation
- Transaction handling logic

## ⚠️ Important Notes

- **This is a demo system only** - not for real financial transactions
- All data is stored locally in the browser
- No actual money or payment processing involved
- Educational project for learning purposes

## 🐛 Troubleshooting

### Common Issues

1. **Balance not updating**
   - Check browser console for errors
   - Ensure JavaScript is enabled
   - Try refreshing the page

2. **Transactions not saving**
   - Check if localStorage is enabled in browser
   - Clear browser cache and try again

3. **Styling issues**
   - Ensure all files (HTML, CSS, JS) are in the same directory
   - Check browser compatibility

### Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 📄 License

This project is created for educational purposes. Feel free to use and modify for learning.

---

**Happy Coding! 🚀**
