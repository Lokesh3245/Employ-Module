import React, { useState } from 'react';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
    const [employees, setEmployees] = useState([
        {
            id: 1,
            name: 'John Doe',
            role: 'Software Engineer',
            salary: '$85,000',
            info: { pan: 'ABCDE1234F', bank: '1234567890', ifsc: 'SBIN0001234' },
            picture: 'https://ui-avatars.com/api/?name=John+Doe&background=random'
        },
        {
            id: 2,
            name: 'Jane Smith',
            role: 'Product Manager',
            salary: '$95,000',
            info: { pan: 'VWXYZ5678G', bank: '0987654321', ifsc: 'HDFC0005678' },
            picture: 'https://ui-avatars.com/api/?name=Jane+Smith&background=random'
        },
        {
            id: 3,
            name: 'Mike Johnson',
            role: 'UI/UX Designer',
            salary: '$75,000',
            info: { pan: 'PQRST9012H', bank: '1122334455', ifsc: 'ICIC0009012' },
            picture: 'https://ui-avatars.com/api/?name=Mike+Johnson&background=random'
        }
    ]);

    const addEmployee = (employee) => {
        setEmployees([...employees, { ...employee, id: Date.now() }]);
    };

    const deleteEmployee = (id) => {
        setEmployees(employees.filter(emp => emp.id !== id));
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Employee Management</h2>
                <div className="user-profile">Admin</div>
            </header>
            <div className="dashboard-content">
                <div className="section-form">
                    <EmployeeForm onAdd={addEmployee} />
                </div>
                <div className="section-list">
                    <EmployeeList employees={employees} onDelete={deleteEmployee} />
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
