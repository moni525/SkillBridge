import { useState, useEffect, useCallback } from 'react';
import { Search, Book, Clock, Bell, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function Library() {
    const [query, setQuery] = useState('');
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const fetchBooks = useCallback(async (searchTerm) => {
        setLoading(true);
        setMessage({ text: '', type: '' });
        try {
            const data = await api.searchBooks(searchTerm);
            setBooks(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching books', error);
            setMessage({ text: 'Failed to reach library service', type: 'error' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBooks('');
    }, [fetchBooks]);

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        await fetchBooks(query);
    };

    const handleReserve = async (copyId) => {
        try {
            const data = await api.reserveBook(copyId);
            setMessage({ text: data.message, type: data.success ? 'success' : 'error' });
            if (data.success) {
                fetchBooks(query);
            }
        } catch (error) {
            console.error('Error reserving book', error);
            setMessage({ text: 'Sign in required to reserve books', type: 'error' });
        }
    };

    const handleNotify = async (bookId) => {
        try {
            const data = await api.notifyBookAvailability(bookId);
            setMessage({ text: data.message, type: data.success ? 'success' : 'error' });
        } catch (error) {
            console.error('Error subscribing to notifications', error);
            setMessage({ text: 'Sign in required for availability alerts', type: 'error' });
        }
    };

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Library</h1>
                <p className="page-subtitle">Search holdings, reserve copies for 24h pickup, or open soft copies</p>
            </div>

            <div className="card-static" style={{ marginBottom: '24px', padding: '16px' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ position: 'relative', flex: '1 1 260px' }}>
                        <Search size={16} strokeWidth={1.5} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Search title, author, or subject"
                            style={{ paddingLeft: '36px' }}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? (
                            <>
                                <span className="spinner" />
                                <span>Searching</span>
                            </>
                        ) : (
                            <span>Search</span>
                        )}
                    </button>
                </form>
            </div>

            {message.text && (
                <div className={`alert-banner ${message.type}`}>
                    {message.type === 'error' ? <AlertCircle size={16} strokeWidth={1.5} /> : <CheckCircle2 size={16} strokeWidth={1.5} />}
                    <span>{message.text}</span>
                </div>
            )}

            <div className="grid-3">
                {books.length === 0 && !loading && (
                    <div className="card-static" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
                        No books match your query
                    </div>
                )}

                {books.map((book) => {
                    const isAvailable = book.available_count > 0;

                    return (
                        <div key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                            <div className="flex-between" style={{ marginBottom: '12px' }}>
                                <span className="tag">{book.subject}</span>
                                <span className="status-inline mono" style={{ fontSize: '12px' }}>
                                    <span className={`status-dot ${isAvailable ? 'status-dot--ok' : 'status-dot--bad'}`} />
                                    <span>{isAvailable ? `${book.available_count}/${book.total_copies}` : `0/${book.total_copies}`}</span>
                                </span>
                            </div>

                            <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px', lineHeight: 1.35 }}>{book.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px', flex: 1 }}>{book.author}</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', fontSize: '13px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                                    <Book size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                                    <span className="mono" style={{ fontSize: '12px' }}>Shelf {book.shelf_location}</span>
                                </div>
                                {!isAvailable && book.expected_availability && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                                        <Clock size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                                        <span className="mono" style={{ fontSize: '12px' }}>Expected {book.expected_availability}</span>
                                    </div>
                                )}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {isAvailable ? (
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        style={{ width: '100%' }}
                                        onClick={() => handleReserve(book.available_copy_id)}
                                    >
                                        Reserve 24h
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        style={{ width: '100%' }}
                                        onClick={() => handleNotify(book.id)}
                                    >
                                        <Bell size={16} strokeWidth={1.5} />
                                        <span>Notify when returned</span>
                                    </button>
                                )}

                                {book.book_pdf && (
                                    <a
                                        href={book.book_pdf}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-secondary"
                                        style={{ width: '100%' }}
                                    >
                                        <ExternalLink size={16} strokeWidth={1.5} />
                                        <span>Open PDF</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
