# ToyTopia - Local Kids Toy Store Platform

A vibrant and playful online marketplace for kids' toys, encouraging families to discover and support local toy sellers.

## Features

### 🎨 Design & UI
- **Vibrant Color Scheme**: Uses the electric blue (#03045E) and lemonade green (#B8FB3C) color combination
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwind CSS and DaisyUI components
- **Smooth Animations**: AOS (Animate On Scroll) animations throughout the site

### 🏠 Home Page
- **Hero Slider**: Swiper.js slider with 3 slides showcasing featured toys
- **Popular Toys Section**: Displays 6 popular toys with ratings, prices, and "View More" buttons
- **Features Section**: Highlights why users should choose ToyTopia
- **Newsletter Signup**: Email subscription section

### 🔐 Authentication
- **Email/Password Login**: Secure authentication with Firebase
- **Google Login**: One-click Google authentication
- **Registration**: User registration with password validation
- **Password Requirements**: 
  - At least 6 characters
  - Must contain uppercase letter
  - Must contain lowercase letter
- **Show/Hide Password**: Toggle password visibility on registration
- **Forgot Password**: Functional forgot password with Gmail redirect

### 🧸 Toy Details (Protected Route)
- **Comprehensive Toy Information**: Name, price, rating, description, seller info
- **Try Now Form**: Contact form for users interested in trying toys
- **Safety Information**: Trust indicators and quality guarantees
- **Responsive Layout**: Beautiful card-based design

### 👤 Profile Management
- **User Information Display**: Name, email, profile picture, account stats
- **Profile Editing**: Update name and photo URL using Firebase updateProfile()
- **Account Information**: Account status, email verification, last sign-in
- **Recent Activity**: Mock activity feed

### 🛡️ Security & Routes
- **Protected Routes**: Toy details and profile pages require authentication
- **Route Protection**: Automatic redirect to login for unauthenticated users
- **Persistent Authentication**: User stays logged in on page reload
- **Loading States**: Proper loading indicators during authentication

### 📱 Additional Features
- **404 Page**: Custom not found page with helpful navigation
- **Dynamic Titles**: Page titles change based on current route
- **Toast Notifications**: Success and error messages using react-hot-toast
- **Navbar Integration**: User avatar with dropdown menu
- **Footer**: Links to terms, privacy policy, and social media

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + DaisyUI
- **Authentication**: Firebase Auth
- **Routing**: React Router v6
- **Animations**: AOS (Animate On Scroll)
- **Slider**: Swiper.js
- **Notifications**: React Hot Toast
- **Icons**: Heroicons (via Tailwind)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ph9
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication with Email/Password and Google providers
   - Update `src/firebase/config.ts` with your Firebase configuration

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.tsx      # Navigation bar with user menu
│   ├── Footer.tsx      # Footer with links and social media
│   └── ProtectedRoute.tsx # Route protection wrapper
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── data/              # Static data
│   └── toys.json      # Toy data with hosted images
├── firebase/          # Firebase configuration
│   └── config.ts      # Firebase setup
├── pages/             # Page components
│   ├── Home.tsx       # Home page with slider and popular toys
│   ├── Login.tsx      # Login page
│   ├── Register.tsx   # Registration page
│   ├── ToyDetails.tsx # Protected toy details page
│   ├── Profile.tsx    # Protected user profile page
│   ├── ForgotPassword.tsx # Forgot password page
│   └── NotFound.tsx   # 404 page
├── App.tsx            # Main app component with routing
├── main.ts            # App entry point
└── style.css          # Global styles and Tailwind imports
```

## Color Scheme

The application uses a vibrant color palette inspired by the provided design:

- **Primary (Electric Blue)**: `#03045E` - Used for headers, buttons, and primary elements
- **Secondary (Lemonade Green)**: `#B8FB3C` - Used for accents, highlights, and secondary buttons
- **Gradients**: Beautiful gradients combining both colors for visual appeal

## Features Implemented

### ✅ Core Requirements
- [x] Navbar with Home and My Profile links
- [x] User authentication with email/password and Google
- [x] Protected routes for toy details and profile
- [x] Home page with slider and popular toys
- [x] Toy details page with Try Now form
- [x] Profile page with user info editing
- [x] 404 page
- [x] Dynamic page titles
- [x] Persistent authentication

### ✅ Challenges Completed
- [x] My Profile page with Firebase updateProfile()
- [x] Show/hide password toggle on registration
- [x] Swiper.js slider implementation
- [x] AOS animations throughout the site
- [x] Forgot password functionality with Gmail redirect

### ✅ Additional Features
- [x] Responsive design for all screen sizes
- [x] Toast notifications for user feedback
- [x] Loading states and error handling
- [x] Beautiful UI with custom animations
- [x] Comprehensive toy data with hosted images
- [x] Social media links in footer
- [x] Newsletter signup section

## Demo Credentials

For testing purposes, you can create an account using any valid email and password that meets the requirements:
- At least 6 characters
- Contains uppercase letter
- Contains lowercase letter

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of a coding challenge.

---

**ToyTopia** - Bringing joy to families, one toy at a time! 🧸✨
