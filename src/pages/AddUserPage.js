import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../store/usersSlice';
import { useNavigate } from 'react-router-dom';

export default function AddUserPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        website: '',
        company: { name: '' },
        address: { street: '', city: '', zipcode: '' }
    });

    const [errors, setErrors] = useState({});

    const handleAdd = (e) => {
        e.preventDefault();

        const newErrors = {};

        // Validate all fields
        if (!form.name.trim()) newErrors.name = 'Name is required';
        if (!form.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
            newErrors.email = 'Invalid email';
        if (!form.phone.trim()) newErrors.phone = 'Phone is required';
        else if (!/^[0-9\-x\s]+$/.test(form.phone))
            newErrors.phone = 'Phone must contain only numbers, dashes, or "x"';
        if (!form.website.trim()) newErrors.website = 'Website is required';
        if (!form.company.name.trim()) newErrors.company = 'Company name is required';
        if (!form.address.street.trim()) newErrors.street = 'Street is required';
        if (!form.address.city.trim()) newErrors.city = 'City is required';
        if (!form.address.zipcode.trim()) newErrors.zipcode = 'Zipcode is required';
        else if (!/^[0-9]{5,10}$/.test(form.address.zipcode))
            newErrors.zipcode = 'Zipcode must be 5-10 digits';

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        dispatch(addUser({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            website: form.website.trim(),
            company: { name: form.company.name.trim() },
            address: {
                street: form.address.street.trim(),
                city: form.address.city.trim(),
                zipcode: form.address.zipcode.trim()
            }
        }));

        setForm({
            name: '',
            email: '',
            phone: '',
            website: '',
            company: { name: '' },
            address: { street: '', city: '', zipcode: '' }
        });

        navigate('/');
    };

    return (
        <div className="container mt-5">
            <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>← Back</button>

            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h3 className="mb-0">Add New User</h3>
                </div>
                <div className="card-body">
                    <form onSubmit={handleAdd}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Name</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                                {errors.name && <small className="text-danger">{errors.name}</small>}
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Phone</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter phone"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                />
                                {errors.phone && <small className="text-danger">{errors.phone}</small>}
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Website</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter website"
                                    value={form.website}
                                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                                />
                                {errors.website && <small className="text-danger">{errors.website}</small>}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Company</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter company name"
                                    value={form.company.name}
                                    onChange={(e) => setForm({ ...form, company: { name: e.target.value } })}
                                />
                                {errors.company && <small className="text-danger">{errors.company}</small>}
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Street</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter street"
                                    value={form.address.street}
                                    onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })}
                                />
                                {errors.street && <small className="text-danger">{errors.street}</small>}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">City</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter city"
                                    value={form.address.city}
                                    onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })}
                                />
                                {errors.city && <small className="text-danger">{errors.city}</small>}
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Zipcode</label>
                                <input
                                    className="form-control"
                                    placeholder="Enter zipcode"
                                    value={form.address.zipcode}
                                    onChange={(e) => setForm({ ...form, address: { ...form.address, zipcode: e.target.value } })}
                                />
                                {errors.zipcode && <small className="text-danger">{errors.zipcode}</small>}
                            </div>
                        </div>

                        <button type="submit" className="btn btn-success w-100 mt-3">
                            Add User
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
