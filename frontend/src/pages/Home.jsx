import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import TweetForm from '../components/TweetForm';
import TweetCard from '../components/TweetCard';
import './Home.css';

const Home = () => {
    const [tweets, setTweets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { isAuthenticated } = useAuth();

    const fetchTweets = async () => {
        try {
            setLoading(true);
            const response = await api.get('/tweets/');
            setTweets(response.data.results || response.data);
        } catch (err) {
            setError('Failed to load tweets');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTweets();
    }, []);

    const handleTweetCreated = () => {
        fetchTweets();
    };

    const handleTweetDeleted = (tweetId) => {
        setTweets(tweets.filter(tweet => tweet.id !== tweetId));
    };

    const handleTweetUpdated = (updatedTweet) => {
        setTweets(tweets.map(tweet =>
            tweet.id === updatedTweet.id ? updatedTweet : tweet
        ));
    };

    return (
        <div className="home-page">
            <div className="container-sm">
                <div className="home-header">
                    <h2>Home</h2>
                    <p className="text-muted">See what's happening</p>
                </div>

                {isAuthenticated && (
                    <TweetForm onTweetCreated={handleTweetCreated} />
                )}

                {error && (
                    <div className="alert alert-error">{error}</div>
                )}

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : tweets.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🐦</div>
                        <h3>No tweets yet</h3>
                        <p className="text-muted">
                            {isAuthenticated
                                ? 'Be the first to post something!'
                                : 'Login to start posting tweets'}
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
    );
};

export default Home;
