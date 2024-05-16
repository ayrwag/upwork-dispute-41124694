import React from 'react';

interface InfoBoxProps {
    children: React.ReactNode;
}

const InfoBox: React.FC<InfoBoxProps> = ({ children }) => {
    return (
        <div className="max-w-4xl mx-auto mt-2 mb-3 p-4 bg-purple-100 bg-opacity-70 rounded-lg shadow-md text-center">
            {children}
        </div>
    );
};

export default InfoBox;
