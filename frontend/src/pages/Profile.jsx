import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import TweetCard from '../components/TweetCard';
import './Profile.css';

const Profile = () => {
    const { username } = useParams();
    const { user: currentUser } = useAuth();
    const [profileUser, setProfileUser] = useState(null);
    const [tweets, setTweets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const isOwnProfile = currentUser?.username === username;

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                // Fetch user profile
                const userResponse = await api.get(`/profiles/${username}/`);
                setProfileUser(userResponse.data);

                // Fetch user's tweets
                const tweetsResponse = await api.get(`/profiles/${username}/tweets/`);
                setTweets(tweetsResponse.data);
            } catch (err) {
                setError('Failed to load profile');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [username]);

    const handleTweetDeleted = (tweetId) => {
        setTweets(tweets.filter(tweet => tweet.id !== tweetId));
    };

    const handleTweetUpdated = (updatedTweet) => {
        setTweets(tweets.map(tweet =>
            tweet.id === updatedTweet.id ? updatedTweet : tweet
        ));
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !profileUser) {
        return (
            <div className="container-sm" style={{ paddingTop: '2rem' }}>
                <div className="alert alert-error">{error || 'User not found'}</div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="container-sm">
                <div className="profile-header fade-in">
                    <div className="profile-cover"></div>

                    <div className="profile-info">
                        <div className="profile-avatar-container">
                            {profileUser.profile?.profile_pic ? (
                                <img
                                    src={profileUser.profile.profile_pic}
                                    alt={profileUser.username}
                                    className="profile-avatar"
                                />
                            ) : (
                                <div className="profile-avatar-placeholder">
                                    {profileUser.username.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>

                        {isOwnProfile && (
                            <Link to="/profile-edit" className="btn btn-secondary edit-profile-btn">
                                Edit Profile
                            </Link>
                        )}
                    </div>

                    <div className="profile-details">
                        <h2 className="profile-name">
                            {profileUser.first_name && profileUser.last_name
                                ? `${profileUser.first_name} ${profileUser.last_name}`
                                : profileUser.username}
                        </h2>
                        <p className="profile-username">@{profileUser.username}</p>

                        {profileUser.profile?.bio && (
                            <p className="profile-bio">{profileUser.profile.bio}</p>
                        )}

                        <div className="profile-meta">
                            {profileUser.profile?.location && (
                                <span className="profile-meta-item">
                                    📍 {profileUser.profile.location}
                                </span>
                            )}
                            {profileUser.profile?.website && (
                                <a
                                    href={profileUser.profile.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="profile-meta-item profile-link"
                                >
                                    🔗 {profileUser.profile.website}
                                </a>
                            )}
                        </div>

                        <div className="profile-stats">
                            <div className="stat-item">
                                <span className="stat-value">{tweets.length}</span>
                                <span className="stat-label">Tweets</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="profile-tweets">
                    <h3 className="tweets-heading">Tweets</h3>

                    {tweets.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">🐦</div>
                            <h3>No tweets yet</h3>
                            <p className="text-muted">
                                {isOwnProfile
                                    ? 'Start sharing your thoughts!'
                                    : `${profileUser.username} hasn't posted anything yet`}
                            </p>
                        </div>
                    ) : (
                        <div className="tweets-list">
                            {tweets.map(tweet => (
                                <TweetCard
                                    key={tweet.id}
                                    tweet={tweet}
                                    onTweetDeleted={handleTweetDeleted}
                                    onTweetUpdated={handleTweetUpdated}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
