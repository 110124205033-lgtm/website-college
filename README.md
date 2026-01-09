# MECHFIL '26 - Aalim Muhammed Salegh College of Engineering Cultural Festival

## 🎭 Complete Cultural Festival Website with Database Integration

### ✨ Features:
- **Full-Stack Application** with MongoDB database
- **13 Cultural Events** with complete details and rules
- **Online Registration System** with form validation
- **Royal Design Theme** with gold and brown colors
- **Responsive Design** for all devices
- **Real-time Countdown Timer**
- **Admin API Endpoints** for registration management

---

## 🚀 Setup Instructions

### Prerequisites:
- **Node.js** (v14 or higher)
- **MongoDB Atlas Account** (or local MongoDB)
- **Internet Connection** for MongoDB Atlas

### 1. Install Dependencies:
```bash
npm install
```

### 2. Setup Images:
Place your actual images in the `images/` folder with the following names:

#### Background Image:
- `images/college-campus.jpg` - College campus photo (1920x1080px)

#### Event Images:
- `images/music-competition.jpg`
- `images/dance-competition.jpg`
- `images/drama.jpg`
- `images/art-exhibition.jpg`

#### Gallery Images:
- `images/music-performance.jpg`
- `images/dance-show.jpg`
- `images/drama-act.jpg`
- `images/art-display.jpg`
- `images/cultural-event.jpg`
- `images/college-fest.jpg`

### 3. Configure MongoDB:
The application is already configured to use your MongoDB Atlas URL:
```
mongodb+srv://mohaneswaran06_db_user:uzMTJEJKpGB1fBbW@cluster0.ndnpuyt.mongodb.net/mechfil_registrations
```

### 4. Run the Application:

#### Start Backend Server:
```bash
npm start
# or for development:
npm run dev
```

#### Open Frontend:
```bash
# Open index.html in your web browser
# or serve static files on port 8080
```

---

## 📊 API Endpoints

### Registration:
- `POST /api/register` - Submit registration form
- `GET /api/registrations` - Get all registrations (admin)
- `GET /api/registration/:id` - Get specific registration

### Example API Response:
```json
{
  "success": true,
  "message": "Registration successful!",
  "registrationId": "64f123..."
}
```

---

## 🎯 Cultural Events Included:

1. **🟨 Dance to Tune** - Spontaneous dance to random beats
2. **🟨 Battle of Bands** - Musical face-off
3. **🟨 Antakshari** - Bollywood song duel
4. **🟨 Adzap** - Creative advertising
5. **🟨 Channel Surfing** - Improv TV channels
6. **🟨 Mono Acting** - Solo performance
7. **🟨 Mime** - Silent storytelling
8. **🟨 Shipwreck** - Survival arguments
9. **🟨 Block and Tackle** - Debate switching
10. **🟨 Illogical Marketing** - Absurd product sales
11. **🟨 60s to Fame** - 60-second talent showcase
12. **🟨 Form from Waste** - Eco-friendly crafts
13. **🟨 Flip Debate** - Position-flipping debate

---

## 🎨 Design Features:

- **Royal Color Scheme**: Gold (#DAA520), Brown (#8B4513)
- **Responsive Layout**: Mobile-first design
- **Interactive Elements**: Hover effects, smooth scrolling
- **Form Validation**: Client-side and server-side validation
- **Professional Typography**: Clean, readable fonts

---

## 🔧 Technical Stack:

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Styling**: Custom CSS with royal theme
- **API**: RESTful endpoints with JSON responses

---

## 📝 Registration Form Fields:

- **Full Name** (required)
- **Department** (CSE, ECE, Mechanical, Civil, Other)
- **Email ID** (validated)
- **Phone Number** (10-digit validation)
- **Year of Study** (1st to 4th year)
- **Event Selection** (13 cultural events)
- **Team Members** (for team events)
- **Additional Message** (optional)

---

## 🎪 Event Information:

- **Dates**: 21 & 22 May 2026
- **Venue**: Aalim Muhammed Salegh College of Engineering
- **Contact**: mechfil@amscollege.edu
- **Phone**: +91 98765 43210

---

## 🚀 Deployment:

### For Production:
1. Set environment variables for production MongoDB URL
2. Deploy backend to services like Heroku, Railway, or Vercel
3. Serve frontend files statically
4. Configure CORS for production domain

### Development Commands:
```bash
npm start      # Production mode
npm run dev    # Development with nodemon
```

---

## 📞 Support:

For any issues with setup or registration system, check:
- MongoDB Atlas connection
- Node.js version compatibility
- Network connectivity for database
- Form validation requirements

**MECHFIL '26 - Where Talent Meets Celebration! 👑🎭**
