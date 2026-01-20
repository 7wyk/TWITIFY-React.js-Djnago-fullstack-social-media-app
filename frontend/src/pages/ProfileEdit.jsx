import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './ProfileEdit.css';

const ProfileEdit = () => {
    const { user, updateUser } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: user?.username || '',
        email: user?.email || '',
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        bio: user?.profile?.bio || '',
        location: user?.profile?.location || '',
        website: user?.profile?.website || '',
        profile_pic: null,
    });

    const [currentProfilePic, setCurrentProfilePic] = useState(user?.profile?.profile_pic || '');
    const [fileName, setFileName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        if (e.target.name === 'profile_pic') {
            const file = e.target.files[0];
            setFormData({
                ...formData,
                profile_pic: file,
            });
            setFileName(file ? file.name : '');
        } else {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value,
            });
        }
    };

    const handleRemoveProfilePic = async () => {
        if (!window.confirm('Are you sure you want to remove your profile picture?')) return;

        setLoading(true);
        try {
            await api.delete('/profile/remove-picture/');
            setCurrentProfilePic('');
            setSuccess('Profile picture removed successfully');

            // Update user context
            const updatedUser = { ...user };
            updatedUser.profile.profile_pic = null;
            updateUser(updatedUser);
        } catch (err) {
            setError('Failed to remove profile picture');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const formDataToSend = new FormData();

            // Only append fields that have values
            if (formData.username) formDataToSend.append('username', formData.username);
            if (formData.email) formDataToSend.append('email', formData.email);
            if (formData.first_name) formDataToSend.append('first_name', formData.first_name);
            if (formData.last_name) formDataToSend.append('last_name', formData.last_name);
            if (formData.bio) formDataToSend.append('bio', formData.bio);
            if (formData.location) formDataToSend.append('location', formData.location);
            if (formData.website) formDataToSend.append('website', formData.website);
            if (formData.profile_pic) formDataToSend.append('profile_pic', formData.profile_pic);

            const response = await api.put('/profile/update/', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Update user context
            updateUser(response.data);
            setSuccess('Profile updated successfully!');

            // Redirect to profile after 1 second
            setTimeout(() => {
                navigate(`/profile/${response.data.username}`);
            }, 1000);
        } catch (err) {
            const errorData = err.response?.data;
            if (errorData) {
                if (typeof errorData === 'object') {
                    const errorMessages = Object.entries(errorData)
                        .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
                        .join('\n');
                    setError(errorMessages);
                } else {
                    setError(errorData);
                }
            } else {
                setError('Failed to update profile');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-edit-page">
            <div className="container-sm">
                <div className="profile-edit-container fade-in">
                    <div className="profile-edit-header">
                        <h2>Edit Profile</h2>
                        <p className="text-muted">Update your profile information</p>
                    </div>

                    {error && (
                        <div className="alert alert-error" style={{ whiteSpace: 'pre-line' }}>
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="alert alert-success">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="profile-edit-form">
                        {/* Current Profile Picture */}
                        {currentProfilePic && (
                            <div className="current-profile-pic">
                                <label className="form-label">Current Profile Picture</label>
                                <div className="profile-pic-preview">
                                    <img src={currentProfilePic} alt="Profile" />
                                    <button
                                        type="button"
                                        onClick={handleRemoveProfilePic}
                                        className="btn btn-danger btn-sm"
                                        disabled={loading}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="username" className="form-label">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Your username"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="first_name" className="form-label">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    id="first_name"
                                    name="first_name"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    placeholder="First name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="last_name" className="form-label">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    id="last_name"
                                    name="last_name"
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    placeholder="Last name"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="bio" className="form-label">
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Tell us about yourself..."
                                rows="4"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="location" className="form-label">
                                Location
                            </label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="City, Country"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="website" className="form-label">
                                Website
                            </label>
                            <input
                                type="url"
                                id="website"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://yourwebsite.com"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                New Profile Picture
                            </label>
                            <div className="file-input-wrapper">
                                <label htmlFor="profile_pic" className="file-input-label">
                                    📷 Choose New Profile Picture
                                </label>
                                <input
                                    type="file"
                                    id="profile_pic"
                                    name="profile_pic"
                                    accept="image/*"
                                    onChange={handleChange}
                                />
                            </div>
                            {fileName && <p className="file-name">Selected: {fileName}</p>}
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={() => navigate(`/profile/${user?.username}`)}
                                className="btn btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProfileEdit;
