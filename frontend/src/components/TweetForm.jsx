import React, { useState } from 'react';
import api from '../services/api';
import './TweetForm.css';

const TweetForm = ({ onTweetCreated, editTweet, onCancel }) => {
    const [content, setContent] = useState(editTweet?.content || '');
    const [image, setImage] = useState(null);
    const [fileName, setFileName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setFileName(file ? file.name : '');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!content.trim()) {
            setError('Tweet content cannot be empty');
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('content', content);
            if (image) {
                formData.append('image', image);
            }

            if (editTweet) {
                // Update existing tweet
                await api.patch(`/tweets/${editTweet.id}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                // Create new tweet
                await api.post('/tweets/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }

            // Reset form
            setContent('');
            setImage(null);
            setFileName('');

            if (onTweetCreated) {
                onTweetCreated();
            }
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to post tweet');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="tweet-form-container">
            <form onSubmit={handleSubmit} className="tweet-form">
                {error && <div className="alert alert-error">{error}</div>}

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What's happening?"
                    maxLength={280}
                    rows={3}
                    className="tweet-textarea"
                />

                <div className="tweet-form-footer">
                    <div className="tweet-form-actions">
                        <div className="file-input-wrapper">
                            <label htmlFor="tweet-image" className="file-input-btn">
                                📷
                            </label>
                            <input
                                type="file"
                                id="tweet-image"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </div>
                        {fileName && <span className="file-name-small">{fileName}</span>}
                    </div>

                    <div className="tweet-form-submit">
                        <span className="char-count" style={{ color: content.length > 260 ? 'var(--error)' : 'var(--text-secondary)' }}>
                            {content.length}/280
                        </span>
                        {onCancel && (
                            <button
                                type="button"
                                onClick={onCancel}
                                className="btn btn-secondary"
                                style={{ padding: '0.5rem 1rem' }}
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading || !content.trim()}
                            style={{ padding: '0.5rem 1.5rem' }}
                        >
                            {loading ? 'Posting...' : editTweet ? 'Update' : 'Tweet'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default TweetForm;
