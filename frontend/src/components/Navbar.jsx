import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🐦</span>
                    <span className="logo-text">Twitify</span>
                </Link>

                <div className="navbar-menu">
                    <Link to="/" className="navbar-link">
                        Home
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link to={`/profile/${user?.username}`} className="navbar-link">
                                Profile
                            </Link>
                            <div className="navbar-user">
                                <button
                                    className="user-menu-btn"
                                    onClick={() => setMenuOpen(!menuOpen)}
                                >
                                    {user?.profile?.profile_pic ? (
                                        <img
                                            src={user.profile.profile_pic}
                                            alt={user.username}
                                            className="user-avatar"
                                        />
                                    ) : (
                                        <div className="user-avatar-placeholder">
                                            {user?.username?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <span className="user-name">{user?.username}</span>
                                </button>

                                {menuOpen && (
                                    <div className="user-dropdown">
                                        <Link
                                            to="/profile-edit"
                                            className="dropdown-item"
                                            onClick={() => setMenuOpen(false)}
                                        >
                                            Edit Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="dropdown-item logout-btn"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-link">
                                Login
                            </Link>
                            <Link to="/register" className="btn btn-primary navbar-btn">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
