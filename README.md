# Q-Sports React Website - Sports Club & Event Management Platform
A modern, comprehensive sports management platform built with React, designed specifically for sports clubs, bars, and event management in Dubai, UAE. The platform enables seamless management of sports facilities, events, and user interactions with advanced booking and approval workflows.

🎯 **Project Overview**
Q-Sports is a full-featured sports management system that connects sports enthusiasts with clubs and bars in Dubai. Built with React and following modern web development practices, it offers a responsive and intuitive experience for players, club administrators, and super administrators across all devices.

✨ **Key Features**

👤 **User Management**
- **Multi-Role Authentication**
  - Member Users (Players)
  - Club/Bar Administrators
  - Super Administrators
- **Profile Management**
  - Personal information editing
  - Profile picture upload and management
  - Social media integration
  - Activity tracking and history
- **Registration & Login**
  - Comprehensive email validation with typo detection
  - Secure password management
  - Role-based access control

🏆 **Club & Bar Management**
- **Venue Registration**
  - Detailed club/bar profiles
  - Image galleries and video content
  - Geolocation integration
  - Service and amenity listings
- **Facility Features**
  - Pool and snooker table management
  - Equipment and coaching services
  - Food and beverage offerings
  - Operating hours and pricing
- **Approval Workflows**
  - Admin approval for new venues
  - Featured venue management
  - Quality control processes

📅 **Event Management**
- **Event Creation & Booking**
  - Tournament and competition scheduling
  - Event registration and enrollment
  - Capacity management
  - Waitlist functionality
- **Event Features**
  - Detailed event descriptions
  - Participant management
  - Payment integration
  - Event analytics and reporting

🎮 **Interactive Features**
- **Daily Quotes**
  - Motivational sports quotes
  - Admin-managed content
  - Scheduled releases
- **Search & Discovery**
  - Advanced filtering options
  - Location-based search
  - Category and price filters
  - Real-time search suggestions

📊 **Admin Dashboard**
- **Super Admin Panel**
  - User management and oversight
  - Club/bar approval workflows
  - Event monitoring and control
  - System analytics and reports
- **Club Admin Dashboard**
  - Venue profile management
  - Event creation and management
  - Member interaction tracking
  - Performance analytics

🛠️ **Technical Implementation**

**Architecture**
```
src/
├── Actions/           # Redux actions
│   ├── clubApprovalActions.js
│   ├── clubsAndBarsActions.js
│   ├── eventsActions.js
│   ├── profileActions.js
│   └── usersAction.js
├── Apis/             # API configuration
│   └── api.js
├── Assets/           # Static resources
│   ├── Banner/
│   ├── Common/
│   ├── Highlights/
│   └── Logo/
├── Components/       # React components
│   ├── Account/      # User management
│   ├── Common/       # Shared components
│   ├── AboutUs/      # About page
│   └── Home/         # Homepage
├── Context/          # React Context
│   └── AuthContext.js
├── DataSet/          # Static data
├── General/          # Utilities
├── Pages/            # Page components
├── Reducers/         # Redux reducers
├── Store/            # Redux store
└── Utils/            # Helper functions
    └── emailValidation.js
```

**State Management**
- **Redux Pattern**
  - Centralized state management
  - Predictable state updates
  - Time-travel debugging
- **Redux Thunk**
  - Async action handling
  - API integration
  - Error management

**API Integration**
- **RESTful Architecture**
  - Secure endpoints
  - Token-based authentication
  - Comprehensive error handling
- **Proxy Configuration**
  - Development proxy setup
  - CORS handling
  - Request/response interceptors

**Responsive Design**
- **Breakpoints**
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Adaptive Layouts**
  - Flexible grid systems
  - Dynamic component sizing
  - Touch-friendly interfaces

🚀 **Getting Started**

**Prerequisites**
```bash
# Check Node.js version (requires v14+)
node --version

# Check npm version
npm --version
```

**Installation**
```bash
# Clone repository
git clone https://github.com/your-username/Q-Sports-React-Website.git

# Navigate to project
cd Q-Sports-React-Website

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm start
```

**Configuration**
- Update API endpoint in `src/Apis/api.js`
- Configure environment variables
- Set up proxy settings for development

**Build for Production**
```bash
# Create production build
npm run build

# Serve production build locally
npm install -g serve
serve -s build -l 3011
```

🎨 **Design System**

**Colors**
- Primary: Sports-themed color palette
- Secondary: Accent colors for highlights
- Surface: Card and background colors
- Status: Success, warning, and error states

**Typography**
- Font Family: Modern sans-serif
- Weights: Regular, Medium, SemiBold, Bold
- Responsive scaling
- Accessibility compliance

**Components**
- Cards: Information containers
- Forms: Input fields with validation
- Buttons: Action elements
- Modals: Overlay dialogs
- Navigation: Header and sidebar

📦 **Dependencies**

**Core Technologies**
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-redux": "^8.0.5",
  "redux": "^4.2.1",
  "react-router-dom": "^6.8.1"
}
```

**UI & Animation**
```json
{
  "framer-motion": "^10.0.0",
  "swiper": "^9.0.0",
  "react-image-lightbox": "^5.1.4",
  "reactstrap": "^9.1.6"
}
```

**Utilities**
```json
{
  "axios": "^1.3.4",
  "react-phone-input-2": "^2.15.1",
  "react-player": "^2.12.0"
}
```

🔒 **Security Features**
- Secure authentication system
- Input validation and sanitization
- XSS prevention measures
- CSRF protection
- Role-based access control
- Email validation with typo detection

📱 **Browser Support**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

🌐 **Deployment**
- **Development**: http://localhost:3011
- **Production**: Configurable deployment
- **Admin Panel**: /admin-account

🤝 **Contributing**
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

📄 **License**
Copyright © 2024 Q-Sports Platform. All rights reserved.

📞 **Support & Contact**

**Developer Contact**
- **Name**: Osama Tahir
- **Email**: otahir21@gmail.com
- **LinkedIn**: [https://www.linkedin.com/in/otahir21](https://www.linkedin.com/in/otahir21)
- **GitHub**: [https://github.com/otahir-21](https://github.com/otahir-21)

📫 **Contact & Professional Info**
- **LinkedIn**: https://www.linkedin.com/in/otahir21
- **GitHub**: https://github.com/otahir-21
- **Email**: otahir21@gmail.com

**Project Support**
- **Technical Issues**: Create an issue on GitHub
- **Feature Requests**: Submit via GitHub Issues
- **General Inquiries**: otahir21@gmail.com

👥 **Development Team**
- **Lead Developer**: Osama Tahir
- **Frontend Development**: React.js Specialist
- **Backend Integration**: API Integration Expert
- **UI/UX Design**: Modern Web Design
- **Quality Assurance**: Testing & Optimization

🏆 **Project Highlights**
- ✅ Comprehensive sports management platform
- ✅ Advanced email validation with typo detection
- ✅ Multi-role authentication system
- ✅ Responsive design for all devices
- ✅ Real-time search and filtering
- ✅ Admin dashboard with full control
- ✅ Event booking and management
- ✅ Club/bar registration and approval
- ✅ Social media integration
- ✅ Modern React architecture

---

**Built with ❤️ by Osama Tahir** | **Empowering Sports Communities in Dubai, UAE**