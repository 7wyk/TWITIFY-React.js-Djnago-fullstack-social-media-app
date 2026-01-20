# Twitify

A modern, full-stack social media platform built with Django and React, featuring real-time tweet posting, user profiles, and a sleek, futuristic UI design.

## 🚀 Features

- **User Authentication**: Secure registration and login system with token-based authentication
- **Tweet Management**: Create, edit, and delete tweets with optional image uploads
- **User Profiles**: Customizable profiles with bio, profile pictures, and activity tracking
- **Responsive Design**: Modern, glassmorphic UI with smooth animations and transitions
- **REST API**: Full-featured API for seamless frontend-backend communication
- **Media Support**: Image uploads for both tweets and profile pictures
- **Real-time Updates**: Dynamic feed with the latest tweets from all users

## 🛠️ Tech Stack

### Backend
- **Django 4.2+**: Robust Python web framework
- **Django REST Framework**: Powerful API development
- **Token Authentication**: Secure user sessions
- **SQLite**: Lightweight database (easily switchable to PostgreSQL)
- **Pillow**: Image processing

### Frontend
- **React 18**: Modern UI library
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Custom CSS**: Futuristic glassmorphic design with animations

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## 🔧 Installation

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/twitify.git
   cd twitify
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations**
   ```bash
   cd twitify
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

6. **Start Django development server**
   ```bash
   python manage.py runserver
   ```

The backend API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## 🎯 Usage

1. **Register a new account** at `/register`
2. **Login** with your credentials
3. **Create tweets** from the home page or dedicated tweet creation page
4. **View and edit your profile** from the navigation menu
5. **Browse tweets** from all users on the home feed
6. **Edit or delete** your own tweets from your profile

## 📁 Project Structure

```
twitify/
├── twitify/                  # Django project directory
│   ├── tweets/              # Main Django app
│   │   ├── models.py        # Database models (Tweet, Profile)
│   │   ├── views.py         # Template-based views
│   │   ├── api_views.py     # REST API endpoints
│   │   ├── serializers.py   # DRF serializers
│   │   ├── forms.py         # Django forms
│   │   └── templates/       # Django templates
│   ├── media/               # User uploaded files
│   ├── manage.py           # Django management script
│   └── twitify/            # Project settings
│       └── settings.py     # Configuration
├── frontend/                # React application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (Auth)
│   │   ├── services/       # API services
│   │   └── App.jsx         # Main app component
│   ├── public/             # Static assets
│   └── package.json        # Node dependencies
└── requirements.txt        # Python dependencies
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/user/` - Get current user

### Tweets
- `GET /api/tweets/` - List all tweets
- `POST /api/tweets/` - Create new tweet
- `GET /api/tweets/{id}/` - Get specific tweet
- `PATCH /api/tweets/{id}/` - Update tweet
- `DELETE /api/tweets/{id}/` - Delete tweet

### Profiles
- `GET /api/profiles/{username}/` - Get user profile
- `GET /api/profiles/{username}/tweets/` - Get user's tweets
- `PUT /api/profile/update/` - Update current user profile
- `DELETE /api/profile/remove-picture/` - Remove profile picture

## 🎨 Design Features

- **Glassmorphism**: Modern frosted glass effect throughout the UI
- **Gradient Accents**: Vibrant purple-pink gradients for interactive elements
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Floating Particles**: Animated background particles for depth
- **Responsive Layout**: Mobile-first design that works on all devices
- **Dark Theme**: Eye-friendly dark color scheme with high contrast

## 🔒 Security Features

- Token-based authentication
- CSRF protection
- Password hashing
- File upload validation
- User authorization checks
- CORS configuration for API security

## 🚧 Future Enhancements

- [ ] Like and retweet functionality
- [ ] Comment/reply system
- [ ] Follow/unfollow users
- [ ] Real-time notifications
- [ ] Direct messaging
- [ ] Hashtag support
- [ ] Search functionality
- [ ] User verification badges
- [ ] Email verification
- [ ] Password reset

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Your Name - [@yourhandle](https://twitter.com/yourhandle)

Project Link: [https://github.com/yourusername/twitify](https://github.com/yourusername/twitify)

## 🙏 Acknowledgments

- Django documentation
- React documentation
- Django REST Framework
- Tailwind CSS for design inspiration
- Font Awesome for icons concept
