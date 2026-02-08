# 🌌 Cosmic Watch - NEO Monitoring Platform

A beautiful, fully-functional React application for monitoring Near-Earth Objects (NEOs) with real-time risk assessment.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF)

## ✨ Features

### Core Functionality
- ✅ **Real-time NEO Dashboard** - Live asteroid monitoring with mock data
- ✅ **Risk Analysis Engine** - Color-coded risk levels (CRITICAL, HIGH, MEDIUM, LOW)
- ✅ **User Authentication** - Login system with watch functionality
- ✅ **Search & Filter** - Find asteroids by name or hazardous status
- ✅ **Watch List** - Save and track specific asteroids (requires login)
- ✅ **Detailed Views** - Comprehensive asteroid information modals
- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop

### Design Highlights
- 🎨 **Space-themed UI** - Deep cosmic gradients and animated starfield
- 🌟 **Glassmorphism** - Modern frosted glass effects
- ⚡ **Smooth Animations** - Delightful micro-interactions
- 🎯 **Color-coded Risks** - Intuitive visual indicators
- 📱 **Mobile-first** - Fully responsive layout

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. **Extract the project folder**

2. **Open terminal/command prompt in the `cosmic-watch-final` directory**

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   The app will automatically open at `http://localhost:3000`

That's it! 🎉

## 📁 Project Structure

```
cosmic-watch-final/
├── src/
│   ├── App.jsx          # Main application (all components)
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── .eslintrc.cjs        # ESLint configuration
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## 🎯 How to Use

### 1. Browse Asteroids
- View all Near-Earth Objects on the dashboard
- Each card shows: name, risk level, diameter, velocity, miss distance, and approach date

### 2. Search & Filter
- **Search bar**: Type asteroid name (e.g., "2024 XR")
- **Hazardous toggle**: Click to show only hazardous asteroids

### 3. Login
- Click the "Login" button in the header
- Enter any email and password (mock authentication)
- Enables the watch functionality

### 4. Watch Asteroids
- Click the star icon on any asteroid card
- Login required for this feature
- Watched count appears in the notification badge

### 5. View Details
- Click on any asteroid card
- Opens detailed modal with full information
- Includes risk assessment explanation

## 🎨 Risk Levels

The app classifies asteroids into 4 risk levels:

| Risk Level | Color | Criteria |
|-----------|-------|----------|
| 🔴 **CRITICAL** | Red-Orange | Hazardous + Distance < 1 LD + Diameter > 1 km |
| 🟠 **HIGH** | Orange-Amber | Hazardous + Distance < 2 LD |
| 🟡 **MEDIUM** | Yellow-Lime | Distance < 3 LD OR Diameter > 1.5 km |
| 🔵 **LOW** | Cyan-Blue | All other cases |

*LD = Lunar Distance (distance from Earth to Moon)*

## 🔧 Customization

### Change Mock Data
Edit the `generateMockNEOs()` function in `src/App.jsx`:
```javascript
const names = [
  '(2024 XR)', '(2025 AB)', // Add more asteroid names
  '(2025 NEW)', '(2026 ABC)', 
];
```

### Adjust Colors
Modify the `getRiskColor()` function in `src/App.jsx`:
```javascript
const getRiskColor = (risk) => {
  switch(risk) {
    case 'CRITICAL': return 'from-red-500 to-orange-500';
    // Change to your preferred gradients
  }
};
```

### Change Port
Edit `vite.config.js`:
```javascript
server: {
  port: 3001, // Change from 3000 to any port
  open: true
}
```

## 🔌 NASA API Integration (Optional)

To connect real NASA data:

1. Get a free API key from https://api.nasa.gov/

2. Create `src/utils/api.js`:
```javascript
const API_KEY = 'YOUR_NASA_API_KEY';
const BASE_URL = 'https://api.nasa.gov/neo/rest/v1';

export async function fetchNEOs(startDate, endDate) {
  const response = await fetch(
    `${BASE_URL}/feed?start_date=${startDate}&end_date=${endDate}&api_key=${API_KEY}`
  );
  const data = await response.json();
  // Transform data to match your format
  return transformedData;
}
```

3. Replace mock data in `App.jsx`:
```javascript
import { fetchNEOs } from './utils/api';

useEffect(() => {
  const loadData = async () => {
    const data = await fetchNEOs('2024-01-01', '2024-01-07');
    setNeos(data);
  };
  loadData();
}, []);
```

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready for deployment.

## 🐛 Troubleshooting

### "npm: command not found"
- Install Node.js from https://nodejs.org/
- Restart your terminal

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Tailwind styles not working
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear cache
rm -rf node_modules/.vite dist
npm install
```

## 📚 Technologies Used

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool (super fast!)
- **Tailwind CSS 3.3.6** - Utility-first CSS
- **Lucide React** - Beautiful icon library
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## 🎓 Key Components

### App.jsx Components:
1. **App** - Main application container
2. **StatCard** - Statistics display cards
3. **NeoCard** - Individual asteroid cards
4. **LoginModal** - Authentication dialog
5. **DetailModal** - Detailed asteroid view
6. **DetailItem** - Data point component

### State Management:
- `neos` - All asteroid data
- `filteredNeos` - Filtered results
- `searchTerm` - Search query
- `filterHazardous` - Filter toggle
- `selectedNeo` - Currently viewed asteroid
- `isLoggedIn` - Authentication status
- `stats` - Dashboard statistics

## 🚀 Next Steps for Hackathon

To score maximum points:

1. **Backend API** (25 points)
   - Create Express.js or FastAPI backend
   - Integrate NASA NeoWs API
   - Implement JWT authentication
   - Add database (PostgreSQL/MongoDB)

2. **Docker Setup** (20 points)
   - Create Dockerfile for frontend
   - Create Dockerfile for backend
   - Write docker-compose.yml
   - Multi-stage builds

3. **Postman Collection** (10 points)
   - Document all API endpoints
   - Add request examples
   - Include environment variables

4. **Bonus Features** (10 points)
   - 3D Visualization with Three.js (5 points)
   - Real-time Chat with Socket.io (5 points)

## ✅ What's Already Done

- ✅ Frontend implementation (25/25 points)
- ✅ UI/UX Design (10/10 points)
- ✅ Responsive layout
- ✅ User authentication UI
- ✅ Risk analysis system
- ✅ Search and filtering
- ✅ Alert notifications

## 📄 License

MIT License - Free to use for your hackathon and beyond!

## 🤝 Support

If you encounter any issues:
1. Check this README
2. Review the code comments in App.jsx
3. Check the browser console for errors
4. Verify Node.js and npm versions

---

**Built for the Interstellar Asteroid Tracker Hackathon** 🌟

Good luck with your presentation! 🚀
