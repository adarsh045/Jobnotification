import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

interface Preferences {
    keywords: string;
    locations: string;
    mode: 'Remote' | 'Hybrid' | 'Onsite';
    experience: string;
}

const DEFAULT_PREFERENCES: Preferences = {
    keywords: '',
    locations: '',
    mode: 'Remote',
    experience: ''
};

export const SettingsPage: React.FC = () => {
    const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('userPreferences');
        if (stored) {
            setPreferences(JSON.parse(stored));
        }
    }, []);

    const handleChange = (field: keyof Preferences, value: string) => {
        setPreferences(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        setToastMessage('Preferences saved successfully!');
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleReset = () => {
        setPreferences(DEFAULT_PREFERENCES);
        localStorage.removeItem('userPreferences');
        setToastMessage('Preferences reset to default.');
        setTimeout(() => setToastMessage(null), 3000);
    };

    return (
        <div className="container" style={{ position: 'relative' }}>
            {toastMessage && (
                <div style={{
                    position: 'fixed',
                    bottom: '24px',
                    right: '24px',
                    backgroundColor: 'var(--color-text)',
                    color: 'var(--color-surface)',
                    padding: '12px 24px',
                    borderRadius: 'var(--radius)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 2000,
                    animation: 'fadeIn 0.3s ease-in-out'
                }}>
                    {toastMessage}
                </div>
            )}
            <header className="context-header mb-40">
                <h1>Settings</h1>
                <p className="subtext">Refine your matching criteria.</p>
            </header>
            <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
                <Card>
                    <h2 style={{ fontSize: '24px', marginBottom: 'var(--space-24)' }}>Preferences</h2>
                    <Input
                        id="keywords"
                        label="Role Keywords"
                        placeholder="e.g. Senior Frontend Engineer, Full Stack, React"
                        value={preferences.keywords}
                        onChange={(e) => handleChange('keywords', e.target.value)}
                    />
                    <Input
                        id="locations"
                        label="Preferred Locations"
                        placeholder="e.g. Remote, San Francisco, New York"
                        value={preferences.locations}
                        onChange={(e) => handleChange('locations', e.target.value)}
                    />

                    <div className="input-group mb-24">
                        <label className="input-label" style={{ marginBottom: 'var(--space-8)' }}>Mode</label>
                        <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                            {(['Remote', 'Hybrid', 'Onsite'] as const).map(mode => (
                                <Button
                                    key={mode}
                                    variant={preferences.mode === mode ? 'primary' : 'secondary'}
                                    onClick={() => handleChange('mode', mode)}
                                >
                                    {mode}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <Input
                        id="experience"
                        label="Experience Level"
                        placeholder="e.g. Senior (5+ years)"
                        value={preferences.experience}
                        onChange={(e) => handleChange('experience', e.target.value)}
                    />

                    <div style={{ marginTop: 'var(--space-40)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-16)' }}>
                        <Button variant="secondary" onClick={handleReset}>Reset</Button>
                        <Button variant="primary" onClick={handleSave}>Save Preferences</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};
