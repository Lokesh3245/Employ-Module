import React, { useState } from 'react';

const EmployeeForm = ({ onAdd }) => {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [salary, setSalary] = useState('');

    // New Fields
    const [pan, setPan] = useState('');
    const [bank, setBank] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [picture, setPicture] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setPicture(url);
            setPreviewUrl(url);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !role || !salary) return;

        onAdd({
            name,
            role,
            salary,
            info: { pan, bank, ifsc },
            picture: previewUrl || `https://ui-avatars.com/api/?name=${name}&background=random`
        });

        // Reset
        setName('');
        setRole('');
        setSalary('');
        setPan('');
        setBank('');
        setIfsc('');
        setPicture(null);
        setPreviewUrl('');
    };

    return (
        <div className="card form-card">
            <h3>Add New Employee</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Profile Picture</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ padding: '0.5rem' }}
                    />
                    {previewUrl && (
                        <div style={{ marginTop: '10px' }}>
                            <img src={previewUrl} alt="Preview" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
                        </div>
                    )}
                </div>

                <div className="form-group">
                    <label>Employee Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Alice Walker" required />
                </div>

                <div className="form-group">
                    <label>Role / Position</label>
                    <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Developer" required />
                </div>

                <div className="form-group">
                    <label>Salary</label>
                    <input type="text" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. $60,000" required />
                </div>

                <h4 style={{ color: 'var(--primary-text)', margin: '1.5rem 0 1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Bank & Legal Details</h4>

                <div className="form-group">
                    <label>PAN Card Number</label>
                    <input type="text" value={pan} onChange={(e) => setPan(e.target.value)} placeholder="ABCDE1234F" />
                </div>

                <div className="form-group">
                    <label>Bank Account Number</label>
                    <input type="text" value={bank} onChange={(e) => setBank(e.target.value)} placeholder="Account No." />
                </div>

                <div className="form-group">
                    <label>IFSC Code</label>
                    <input type="text" value={ifsc} onChange={(e) => setIfsc(e.target.value)} placeholder="IFSC Code" />
                </div>

                <button type="submit" className="btn-primary">Add Employee</button>
            </form>
        </div>
    );
};

export default EmployeeForm;
