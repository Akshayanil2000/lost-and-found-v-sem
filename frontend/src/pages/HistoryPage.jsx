import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './HistoryPage.css'; // You can create a CSS file for styling

const HistoryPage = () => {
    const [historyItems, setHistoryItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [noHistoryMessage, setNoHistoryMessage] = useState(null); // State for "No history" message

    useEffect(() => {
        const fetchHistoryItems = async () => {
            setLoading(true);
            setError(null);
            setNoHistoryMessage(null); // Clear any previous "No history" message
            const username = localStorage.getItem("username"); // Get username from localStorage

            if (!username) {
                setError("Please log in to view history.");
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`http://localhost:8082/history/history-items?username=${username}`); // Send username as query parameter

                if (response.data.message === "No history for this user") {
                    setNoHistoryMessage(response.data.message); // Set "No history" message
                    setHistoryItems([]); // Ensure historyItems is empty
                } else {
                    setHistoryItems(response.data.historyItems); // Set history items from response
                }

            } catch (err) {
                console.error("Error fetching history items:", err);
                setError(err.message || "Failed to load history items.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistoryItems();
    }, []);

    if (loading) {
        return <p>Loading history items...</p>;
    }

    if (error) {
        return <p className="error-message">Error: {error}</p>;
    }

    return (
        <div className="history-page-container">
            <h2>Item History ({historyItems.length})</h2>
            {noHistoryMessage ? ( // Display "No history" message if set
                <p>{noHistoryMessage}</p>
            ) : historyItems.length === 0 ? (
                <p>No items in history yet.</p>
            ) : (
                <ul className="history-item-list">
                    {historyItems.map(item => (
                        <li key={item.id} className="history-item">
                            <h3>{item.name} ({item.type})</h3>
                            <p>Location: {item.location}</p>
                            <p>Deleted at: {new Date(item.deleted_at).toLocaleString()}</p>
                            {item.image_url && (
                                <img src={item.image_url} alt={item.name} style={{ maxWidth: '100px', maxHeight: '100px' }} />
                            )}
                            {/* Add more details you want to display */}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HistoryPage;
