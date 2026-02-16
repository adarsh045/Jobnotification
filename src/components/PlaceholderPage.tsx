import React from 'react';

interface PlaceholderPageProps {
    title: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
    return (
        <div className="container">
            <header className="context-header mb-40">
                <h1>{title}</h1>
                <p className="subtext">This section will be built in the next step.</p>
            </header>
        </div>
    );
};
