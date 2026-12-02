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
            setMessage({ text: 'Failed to connect to the library system.', type: 'error' });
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
                handleSearch();
            }
        } catch (error) {
            console.error('Error reserving book', error);
            setMessage({ text: 'Ensure you are logged in to reserve books.', type: 'error' });
        }
    };

    const handleNotify = async (bookId) => {
        try {
            const data = await api.notifyBookAvailability(bookId);
            setMessage({ text: data.message, type: data.success ? 'success' : 'error' });
        } catch (error) {
            console.error('Error subscribing to notifications', error);
            setMessage({ text: 'Ensure you are logged in to get notifications.', type: 'error' });
        }
    };

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">RMKCET Library</h1>
                <p className="page-subtitle">Search, reserve, and access physical &amp; digital campus library materials.</p>
            </div>

            <div className="card-static" style={{ marginBottom: '2rem', padding: '1.15rem' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                    <div style={{ position: 'relative', flex: '1 1 260px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.95rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Search by title, author, or subject..."
                            style={{ paddingLeft: '2.75rem' }}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ whiteSpace: 'nowrap' }}>
                        {loading ? (
                            <>
                                <span className="spinner" />
                                <span>Searching...</span>
                            </>
                        ) : (
                            <span>Search Books</span>
                        )}
                    </button>
                </form>
            </div>

            {message.text && (
                <div className={`alert-banner ${message.type}`}>
                    {message.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                    <span>{message.text}</span>
                </div>
            )}

            <div className="grid-3">
                {books.length === 0 && !loading && (
                    <div className="card-static" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                        No books found matching your criteria.
                    </div>
                )}

                {books.map((book) => {
                    const isAvailable = book.available_count > 0;

                    return (
                        <div key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                <span className="badge">{book.subject}</span>
                                <span className={`badge ${isAvailable ? 'badge-teal' : 'badge-danger'}`}>
                                    {isAvailable ? `${book.available_count}/${book.total_copies} Available` : '0 Available'}
                                </span>
                            </div>

                            <h3 style={{ fontSize: '1.14rem', marginBottom: '0.4rem', lineHeight: 1.3 }}>{book.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginBottom: '1.25rem', flex: 1 }}>By {book.author}</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.35rem', fontSize: '0.84rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                    <Book size={15} style={{ color: 'var(--accent-purple)' }} />
                                    <span>Shelf: {book.shelf_location}</span>
                                </div>
                                {!isAvailable && book.expected_availability && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                        <Clock size={15} style={{ color: 'var(--accent-teal-text)' }} />
                                        <span>Expected: {book.expected_availability}</span>
                                    </div>
                                )}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                                {isAvailable ? (
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        style={{ width: '100%' }}
                                        onClick={() => handleReserve(book.available_copy_id)}
                                    >
                                        Reserve for 24h
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        style={{ width: '100%', borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}
                                        onClick={() => handleNotify(book.id)}
                                    >
                                        <Bell size={15} />
                                        <span>Notify Me</span>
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
                                        <ExternalLink size={15} />
                                        <span>View Soft Copy</span>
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
