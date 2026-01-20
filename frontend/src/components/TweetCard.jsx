import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './TweetCard.css';

const TweetCard = ({ tweet, onTweetDeleted, onTweetUpdated }) => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(tweet.content);
    const [loading, setLoading] = useState(false);
    const isOwner = user?.id === tweet.user.id;

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);

        if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this tweet?')) return;

        setLoading(true);
        try {
            await api.delete(`/tweets/${tweet.id}/`);
            if (onTweetDeleted) {
                onTweetDeleted(tweet.id);
            }
        } catch (err) {
            alert('Failed to delete tweet');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        if (!editContent.trim()) {
            alert('Tweet content cannot be empty');
            return;
        }

        setLoading(true);
        try {
            const response = await api.patch(`/tweets/${tweet.id}/`, {
                content: editContent,
            });
            if (onTweetUpdated) {
                onTweetUpdated(response.data);
            }
            setIsEditing(false);
        } catch (err) {
            alert('Failed to update tweet');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="tweet-card fade-in">
            <div className="tweet-header">
                <Link to={`/profile/${tweet.user.username}`} className="tweet-user">
                    {tweet.user.profile?.profile_pic ? (
                        <img
                            src={tweet.user.profile.profile_pic}
                            alt={tweet.user.username}
                            className="tweet-avatar"
                        />
                    ) : (
                        <div className="tweet-avatar-placeholder">
                            {tweet.user.username.charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div className="tweet-user-info">
                        <span className="tweet-username">{tweet.user.username}</span>
                        <span className="tweet-date">{formatDate(tweet.created_at)}</span>
                    </div>
                </Link>

                {isOwner && !isEditing && (
                    <div className="tweet-actions">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="tweet-action-btn edit-btn"
                            title="Edit"
                        >
                            ✏️
                        </button>
                        <button
                            onClick={handleDelete}
                            className="tweet-action-btn delete-btn"
                            disabled={loading}
                            title="Delete"
                        >
                            🗑️
                        </button>
                    </div>
                )}
            </div>

            {isEditing ? (
                <div className="tweet-edit">
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="tweet-edit-textarea"
                        maxLength={280}
                    />
                    <div className="tweet-edit-actions">
                        <button
                            onClick={() => setIsEditing(false)}
                            className="btn btn-secondary"
                            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleUpdate}
                            className="btn btn-primary"
                            disabled={loading}
                            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                        >
                            {loading ? 'Updating...' : 'Update'}
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <p className="tweet-content">{tweet.content}</p>
                    {tweet.image && (
                        <img
                            src={tweet.image}
                            alt="Tweet"
                            className="tweet-image"
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default TweetCard;
