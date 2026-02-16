import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Link } from 'react-router-dom';

interface ProjectLinks {
    lovable: string;
    github: string;
    live: string;
}

const STEPS = [
    { id: 'setup', label: 'Project Setup & Design System', status: 'Completed' },
    { id: 'data', label: 'Job Data Integration', status: 'Completed' },
    { id: 'dashboard', label: 'Dashboard & Filters', status: 'Completed' },
    { id: 'saved', label: 'Saved Jobs Feature', status: 'Completed' },
    { id: 'digest', label: 'Daily Digest Engine', status: 'Completed' },
    { id: 'status', label: 'Status Tracking System', status: 'Completed' },
    { id: 'tests', label: 'Test Checklist Implementation', status: 'Completed' },
    { id: 'ship', label: 'Ship Locking Mechanism', status: 'Completed' },
];

export const ProofPage: React.FC = () => {
    const [links, setLinks] = useState<ProjectLinks>({ lovable: '', github: '', live: '' });
    const [checklistPassed, setChecklistPassed] = useState(false);
    const [isShipped, setIsShipped] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const [urlErrors, setUrlErrors] = useState<Record<string, boolean>>({ lovable: false, github: false, live: false });

    // URL Validation Helper
    const isValidUrl = (string: string) => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    };

    useEffect(() => {
        const storedLinks = localStorage.getItem('projectLinks');
        if (storedLinks) setLinks(JSON.parse(storedLinks));

        const storedChecklist = localStorage.getItem('testChecklistStatus');
        if (storedChecklist) {
            const checks = JSON.parse(storedChecklist);
            const passedCount = Object.values(checks).filter(Boolean).length;
            setChecklistPassed(passedCount === 10);
        }
    }, []);

    useEffect(() => {
        const allLinksPresent = links.lovable && links.github && links.live;
        const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.live);

        if (allLinksPresent && allLinksValid && checklistPassed) {
            setIsShipped(true);
        } else {
            setIsShipped(false);
        }
    }, [links, checklistPassed]);

    const handleLinkChange = (field: keyof ProjectLinks, value: string) => {
        const newLinks = { ...links, [field]: value };
        setLinks(newLinks);

        // Validate on change
        if (value && !isValidUrl(value)) {
            setUrlErrors(prev => ({ ...prev, [field]: true }));
        } else {
            setUrlErrors(prev => ({ ...prev, [field]: false }));
        }

        localStorage.setItem('projectLinks', JSON.stringify(newLinks));
    };

    const copySubmission = () => {
        const text = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.live}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

        navigator.clipboard.writeText(text);
        setToastMessage('Submission copied to clipboard.');
        setTimeout(() => setToastMessage(null), 3000);
    };

    const getStatusBadge = () => {
        if (isShipped) return { label: 'Shipped', color: 'var(--color-success)', bg: 'rgba(75, 181, 67, 0.1)' };
        if (links.lovable || links.github || links.live) return { label: 'In Progress', color: 'var(--color-accent)', bg: 'rgba(0, 112, 243, 0.1)' };
        return { label: 'Not Started', color: 'var(--color-text-secondary)', bg: 'rgba(0, 0, 0, 0.05)' };
    };

    const statusObj = getStatusBadge();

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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Proof & Validation</h1>
                        <p className="subtext">Project 1 — Job Notification Tracker</p>
                    </div>
                    <div style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius)',
                        backgroundColor: statusObj.bg,
                        color: statusObj.color,
                        fontWeight: 600,
                        fontSize: '14px'
                    }}>
                        {statusObj.label}
                    </div>
                </div>
            </header>

            <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-40)' }}>

                {/* Step Summary */}
                <Card title="Step Completion Summary">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--space-16)' }}>
                        {STEPS.map(step => (
                            <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                                <span style={{ color: 'var(--color-success)', fontSize: '16px' }}>✓</span>
                                <span style={{ color: 'var(--color-text-secondary)' }}>{step.label}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Checklist Requirement */}
                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '18px', margin: 0, marginBottom: '4px' }}>Test Checklist Verification</h3>
                            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', margin: 0 }}>
                                Must pass all 10 items to ship.
                            </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{
                                fontWeight: 600,
                                color: checklistPassed ? 'var(--color-success)' : 'var(--color-warning)'
                            }}>
                                {checklistPassed ? 'Passed' : 'Pending'}
                            </span>
                            <Link to="/jt/07-test" style={{ textDecoration: 'none' }}>
                                <Button variant="secondary" style={{ fontSize: '12px', padding: '4px 12px' }}>View Checklist</Button>
                            </Link>
                        </div>
                    </div>
                </Card>

                {/* Validation Links */}
                <Card title="Artifact Collection">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
                        <div>
                            <Input
                                id="lovable"
                                label="Lovable Project Link"
                                placeholder="https://lovable.dev/..."
                                value={links.lovable}
                                onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                style={{ borderColor: urlErrors.lovable ? 'var(--color-warning)' : '' }}
                            />
                            {urlErrors.lovable && <div style={{ color: 'var(--color-warning)', fontSize: '12px', marginTop: '4px' }}>Invalid URL format</div>}
                        </div>
                        <div>
                            <Input
                                id="github"
                                label="GitHub Repository Link"
                                placeholder="https://github.com/..."
                                value={links.github}
                                onChange={(e) => handleLinkChange('github', e.target.value)}
                                style={{ borderColor: urlErrors.github ? 'var(--color-warning)' : '' }}
                            />
                            {urlErrors.github && <div style={{ color: 'var(--color-warning)', fontSize: '12px', marginTop: '4px' }}>Invalid URL format</div>}
                        </div>
                        <div>
                            <Input
                                id="live"
                                label="Live Deployment Link"
                                placeholder="https://vercel.app/..."
                                value={links.live}
                                onChange={(e) => handleLinkChange('live', e.target.value)}
                                style={{ borderColor: urlErrors.live ? 'var(--color-warning)' : '' }}
                            />
                            {urlErrors.live && <div style={{ color: 'var(--color-warning)', fontSize: '12px', marginTop: '4px' }}>Invalid URL format</div>}
                        </div>
                    </div>
                </Card>

                {/* Final Actions */}
                <div style={{ textAlign: 'center' }}>
                    {isShipped ? (
                        <div style={{ marginBottom: 'var(--space-24)', padding: '16px', backgroundColor: 'rgba(75, 181, 67, 0.05)', borderRadius: 'var(--radius)', border: '1px solid var(--color-success)' }}>
                            <p style={{ color: 'var(--color-success)', fontWeight: 600, marginBottom: '16px' }}>
                                Project 1 Shipped Successfully.
                            </p>
                            <Button variant="primary" onClick={copySubmission}>
                                Copy Final Submission
                            </Button>
                        </div>
                    ) : (
                        <div style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                            Complete checklist and provide all links to enable submission.
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};
