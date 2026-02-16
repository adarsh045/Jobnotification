import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { jobData } from '../data/jobData';
import type { Job } from '../types/Job';

export const SavedPage: React.FC = () => {
    const [savedJobs, setSavedJobs] = useState<Job[]>([]);

    useEffect(() => {
        const savedIds = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        const jobs = jobData.filter(job => savedIds.includes(job.id));
        setSavedJobs(jobs);
    }, []);

    const handleRemove = (id: string) => {
        const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        const newSaved = saved.filter((existing: string) => existing !== id);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
        setSavedJobs(savedJobs.filter(job => job.id !== id));
    };

    if (savedJobs.length === 0) {
        return (
            <div className="container">
                <header className="context-header mb-40">
                    <h1>Saved Jobs</h1>
                    <p className="subtext">Your curated collection.</p>
                </header>
                <div className="empty-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius)', border: '1px dashed var(--color-border)' }}>
                    <h3 className="mb-16" style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>No saved jobs yet</h3>
                    <p className="subtext" style={{ maxWidth: '400px', textAlign: 'center', marginBottom: 'var(--space-24)' }}>
                        Save jobs from your dashboard to review later.
                    </p>
                    <a href="/dashboard">
                        <Button variant="secondary">Go to Dashboard</Button>
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <header className="context-header mb-40">
                <h1>Saved Jobs</h1>
                <p className="subtext">Your curated collection.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-24)' }}>
                {savedJobs.map(job => (
                    <Card key={job.id} className="job-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-16)' }}>
                            <div>
                                <h3 style={{ fontSize: '18px', margin: '0 0 4px 0', color: 'var(--color-text)' }}>{job.title}</h3>
                                <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{job.company}</div>
                            </div>
                            <span className="badge badge-default" style={{ height: 'fit-content' }}>{job.source}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 'var(--space-24)' }}>
                            <span className="badge badge-default" style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)' }}>
                                {job.location} ({job.mode})
                            </span>
                            <span className="badge badge-default" style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)' }}>
                                {job.experience}
                            </span>
                            <span className="badge badge-default" style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)' }}>
                                {job.salaryRange}
                            </span>
                        </div>

                        <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-24)', fontStyle: 'italic' }}>
                            Posted {job.postedDaysAgo} days ago
                        </p>

                        <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                            <Button variant="primary" style={{ flex: 1, fontSize: '14px' }} onClick={() => window.open(job.applyUrl, '_blank')}>Apply</Button>
                            <Button variant="secondary" style={{ flex: 1, fontSize: '14px' }} onClick={() => handleRemove(job.id)}>Remove</Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
