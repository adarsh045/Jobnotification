import React from 'react';

export const TopBar: React.FC = () => {
    return (
        <header className="top-bar container">
            {/* Left: Project name */}
            <h3 style={{ margin: 0, fontSize: '18px', fontFamily: 'var(--font-serif)', letterSpacing: '0.02em', color: 'var(--color-text)' }}>
                KodNest Premium Build System
            </h3>

            {/* Center: Progress indicator */}
            <div style={{ flex: 1, textAlign: 'center' }}>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                    Step 2 <span style={{ color: 'var(--color-border)' }}>/</span> 5
                </span>
            </div>

            {/* Right: Status badge */}
            <div>
                <span className="badge badge-warning">In Progress</span>
            </div>
        </header>
    );
};
