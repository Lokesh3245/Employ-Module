import React from 'react';
import './FeatureModule.css';

const FeatureModule = ({ title, description }) => {
    return (
        <div className="feature-module">
            <div className="module-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <button className="module-btn">Learn More</button>
            </div>
        </div>
    );
};

export default FeatureModule;
