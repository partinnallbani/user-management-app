import React, { useState } from 'react';

export default function AddUserForm({ onAdd }) {
    const [form, setForm] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.email.trim()) e.email = 'Email is required';
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
            e.email = 'Invalid email';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        if (!validate()) return;
        onAdd({ name: form.name.trim(), email: form.email.trim(), company: { name: 'Local Company' } });
        setForm({ name: '', email: '' });
    };

    return (
        <form onSubmit={handleSubmit} className="mb-3 d-flex flex-wrap gap-2">
            <div className="me-2">
                <input
                    className="form-control"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <small className="text-danger">{errors.name}</small>}
            </div>

            <div className="me-2">
                <input
                    className="form-control"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <small className="text-danger">{errors.email}</small>}
            </div>

            <button type="submit" className="btn btn-primary">Add User</button>
        </form>

    );
}
