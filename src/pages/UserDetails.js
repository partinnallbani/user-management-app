import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { items } = useSelector((s) => s.users);

    const user = items.find((u) => u.id.toString() === id);
    if (!user) return <p className="text-danger mt-4">User not found</p>;

    return (
        <div className="container mt-4">
            <button
                className="btn btn-secondary mb-3"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="card shadow-sm">
                <div className="card-body">
                    <h3 className="card-title mb-3">{user.name}</h3>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone || '—'}</p>
                    <p><strong>Website:</strong> {user.website || '—'}</p>
                    <p><strong>Company:</strong> {user.company?.name || '—'}</p>
                    <p><strong>Address:</strong> {user.address ? `${user.address.street}, ${user.address.city}, ${user.address.zipcode}` : '—'}</p>
                </div>
            </div>
        </div>
    );
}
