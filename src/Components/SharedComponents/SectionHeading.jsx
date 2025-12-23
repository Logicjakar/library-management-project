import React from 'react';

const SectionHeading = ({ heading, colorHeading, description }) => {
    return (
        <div className="text-center my-6">
            <h3 className="text-2xl font-semibold">
                {heading} <span className="text-primary">{colorHeading}</span>
            </h3>
            <p className="text-gray-600 mt-2">{description}</p>     
            
        </div>
    );
};

export default SectionHeading;