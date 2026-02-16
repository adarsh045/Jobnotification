import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../components/Button';

export const LandingPage: React.FC = () => {
    return (
        <div className="container" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', marginBottom: 'var(--space-64)' }}>
            <h1 style={{ fontSize: '64px', maxWidth: '800px', margin: '0 0 var(--space-24) 0' }}>
                Stop Missing The Right Jobs.
            </h1>
            <p className="subtext" style={{ maxWidth: '600px', margin: '0 auto var(--space-40) auto' }}>
                Precision-matched job discovery delivered daily at 9AM.
            </p>
            <NavLink to="/settings">
                <Button variant="primary" style={{ fontSize: '18px', padding: '16px 32px' }}>
                    Start Tracking
                </Button>
            </NavLink>
        </div>
    );
};
