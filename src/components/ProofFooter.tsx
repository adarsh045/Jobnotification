import React, { useState } from 'react';
import { Button } from './Button';

interface ChecklistItem {
    id: string;
    label: string;
    completed: boolean;
    requiredProof?: boolean;
}

export const ProofFooter: React.FC = () => {
    const [items, setItems] = useState<ChecklistItem[]>([
        { id: '1', label: 'UI Built', completed: false },
        { id: '2', label: 'Logic Working', completed: false },
        { id: '3', label: 'Test Passed', completed: false },
        { id: '4', label: 'Deployed', completed: false },
    ]);

    const toggleItem = (id: string) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    return (
        <footer className="proof-footer container">
            <div style={{ display: 'flex', gap: 'var(--space-24)', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-secondary)' }}>
                    Validation
                </span>
                <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                    {items.map(item => (
                        <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleItem(item.id)}
                                style={{ width: '16px', height: '16px', accentColor: 'var(--color-success)' }}
                            />
                            <span style={{ color: item.completed ? 'var(--color-text)' : 'var(--color-text-secondary)', transition: 'color 0.2s' }}>
                                {item.label}
                            </span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <Button variant="secondary" style={{ fontSize: '14px', padding: '8px 16px' }}>
                    Reset
                </Button>
            </div>
        </footer>
    );
};
