import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, sortByName } from '../store/usersSlice';
import { Link, useNavigate } from 'react-router-dom';

export default function UsersPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items, status, error } = useSelector((s) => s.users);
    const [query, setQuery] = useState('');

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const handleSort = () => dispatch(sortByName());

    const filtered = items.filter(
        (u) =>
            u.name.toLowerCase().includes(query.toLowerCase()) ||
            (u.email && u.email.toLowerCase().includes(query.toLowerCase()))
    );

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">User Management App</h2>


            <div className="d-flex justify-content-start flex-wrap mb-4 gap-2 align-items-center">
                <button
                    className="btn btn-primary"
                    onClick={() => navigate('/add-user')}
                >
                    Add User
                </button>
                <button className="btn btn-secondary" onClick={handleSort}>
                    Sort by Name
                </button>

                <input
                    type="text"
                    placeholder="Search by name or email"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="form-control ms-auto w-auto"
                />
            </div>

            {status === 'loading' && <p>Loading users...</p>}
            {status === 'failed' && <p className="text-danger">Error: {error}</p>}

            <div className="row g-4">
                {filtered.map((user) => (
                    <div key={user.id} className="col-sm-6 col-md-4">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">{user.name}</h5>
                                <p className="card-text"><strong>Email:</strong> {user.email}</p>
                                <p className="card-text"><strong>Phone:</strong> {user.phone || '—'}</p>
                                <p className="card-text"><strong>Website:</strong> {user.website || '—'}</p>
                                <p className="card-text"><strong>Company:</strong> {user.company?.name || '—'}</p>
                                <p className="card-text">
                                    <strong>Address:</strong>{' '}
                                    {user.address
                                        ? `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`
                                        : '—'}
                                </p>
                                <Link
                                    to={`/users/${user.id}`}
                                    className="btn btn-primary btn-sm mt-2"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
