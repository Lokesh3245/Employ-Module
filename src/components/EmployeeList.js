import React from 'react';

const EmployeeList = ({ employees, onDelete }) => {
    return (
        <div className="card list-card">
            <h3>Current Employees</h3>
            <div className="table-responsive">
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Role & Salary</th>
                            <th>Bank Details</th>
                            <th>PAN Card</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No employees found.</td>
                            </tr>
                        ) : (
                            employees.map(emp => (
                                <tr key={emp.id}>
                                    <td>
                                        <div className="employee-info">
                                            <img
                                                src={emp.picture || `https://ui-avatars.com/api/?name=${emp.name}`}
                                                alt={emp.name}
                                                className="avatar"
                                                style={{ objectFit: 'cover' }}
                                            />
                                            <span style={{ fontWeight: '600' }}>{emp.name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                            <span>{emp.role}</span>
                                            <span className="salary-badge" style={{ width: 'fit-content' }}>{emp.salary}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <span style={{ opacity: 0.7 }}>Acct:</span>
                                                <span>{emp.info?.bank || 'N/A'}</span>
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <span style={{ opacity: 0.7 }}>IFSC:</span>
                                                <span>{emp.info?.ifsc || 'N/A'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ fontFamily: 'monospace', background: 'rgba(0,0,0,0.2)', padding: '0.2rem 0.5rem', borderRadius: '4px', display: 'inline-block' }}>
                                            {emp.info?.pan || 'N/A'}
                                        </div>
                                    </td>
                                    <td>
                                        <button
                                            className="btn-delete"
                                            onClick={() => onDelete(emp.id)}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeList;
