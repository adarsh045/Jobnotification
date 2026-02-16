import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const ShipPage: React.FC = () => {
    const [isLocked, setIsLocked] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('testChecklistStatus');
        if (stored) {
            const checks = JSON.parse(stored);
            const passed = Object.values(checks).filter(Boolean).length;
            if (passed === 10) {
                setIsLocked(false);
            }
        }
    }, []);

    if (isLocked) {
        return (
            <div className="container">
                <header className="context-header mb-40">
                    <h1>Shipment Status</h1>
                    <p className="subtext">Awaiting final validation.</p>
                </header>
                <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                    <Card style={{ padding: 'var(--space-64)', border: '1px solid var(--color-warning)' }}>
                        <div style={{ fontSize: '64px', marginBottom: 'var(--space-24)', }}>🔒</div>
                        <h2 style={{ fontSize: '32px', marginBottom: 'var(--space-16)', color: 'var(--color-warning)' }}>
                            LOCKED
                        </h2>
                        <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-40)' }}>
                            Resolve all issues before shipping.
                        </p>
                        <Link to="/jt/07-test" style={{ textDecoration: 'none' }}>
                            <Button variant="primary">Go to Checklist</Button>
                        </Link>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <header className="context-header mb-40">
                <h1>Shipment Status</h1>
                <p className="subtext">Ready for launch.</p>
            </header>
            <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                <Card style={{ padding: 'var(--space-64)', border: '1px solid var(--color-success)', backgroundColor: 'rgba(75, 181, 67, 0.05)' }}>
                    <div style={{ fontSize: '64px', marginBottom: 'var(--space-24)', }}>🚀</div>
                    <h2 style={{ fontSize: '32px', marginBottom: 'var(--space-16)', color: 'var(--color-success)' }}>
                        READY TO SHIP
                    </h2>
                    <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-40)' }}>
                        All tests passed. System integrity verified.
                    </p>
                    <div style={{ padding: '12px', border: '1px solid var(--color-success)', borderRadius: 'var(--radius)', color: 'var(--color-success)', fontWeight: 600 }}>
                        Deployment Authorized
                    </div>
                </Card>
            </div>
        </div>
    );
};
