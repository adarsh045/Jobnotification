import React, { useState, useEffect } from 'react';

import { Button } from '../components/Button';
import { jobData } from '../data/jobData';
import type { Job } from '../types/Job';

// Helper to format date
const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

export const DigestPage: React.FC = () => {
    const [digestJobs, setDigestJobs] = useState<Job[]>([]);
    const [isGenerated, setIsGenerated] = useState(false);

    const [recentUpdates, setRecentUpdates] = useState<{ job: Job, status: string, date: string }[]>([]);

    useEffect(() => {
        // Check if digest already exists for today
        const today = new Date().toISOString().split('T')[0];
        const savedDigest = localStorage.getItem(`jobTrackerDigest_${today}`);

        if (savedDigest) {
            setDigestJobs(JSON.parse(savedDigest));
            setIsGenerated(true);
        }

        // Load recent status updates
        const storedStatuses = localStorage.getItem('jobStatuses');
        if (storedStatuses) {
            const parsed: Record<string, { status: string, date: string }> = JSON.parse(storedStatuses);
            const updates = Object.entries(parsed)
                .filter(([_, data]) => data.status !== 'Not Applied')
                .map(([id, data]) => {
                    const job = jobData.find(j => j.id === id);
                    return job ? { job, status: data.status, date: data.date } : null;
                })
                .filter((item): item is { job: Job, status: string, date: string } => item !== null);

            updates.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            setRecentUpdates(updates.slice(0, 5));
        }
    }, []);

    const generateDigest = () => {
        // Advanced Digest Logic
        // 1. Sort by "Match Score" (Simulating match score by giving higher weight to recent jobs and "SDE" roles)
        // 2. Sort by postedDaysAgo ascending

        const scoredJobs = jobData.map(job => {
            let matchScore = Math.random() * 100; // Base random score

            // Boost score for certain criteria (Simulation of preference matching)
            if (job.title.includes('SDE') || job.title.includes('Developer')) matchScore += 20;
            if (job.postedDaysAgo <= 2) matchScore += 15;
            if (job.salaryRange.includes('LPA')) matchScore += 10;

            return { ...job, matchScore };
        });

        // Sort: Match Score Descending, then Posted Days Ascending
        scoredJobs.sort((a, b) => {
            if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
            return a.postedDaysAgo - b.postedDaysAgo;
        });

        const selected = scoredJobs.slice(0, 10);

        setDigestJobs(selected);
        setIsGenerated(true);

        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(selected));
    };

    const copyDigest = () => {
        if (digestJobs.length === 0) return;

        const text = `Job Digest - ${getFormattedDate()}\n\n` +
            digestJobs.map((job, i) =>
                `${i + 1}. ${job.title} at ${job.company}\n` +
                `   ${job.location} (${job.mode}) | ${job.salaryRange}\n` +
                `   Apply: ${job.applyUrl}\n`
            ).join('\n');

        navigator.clipboard.writeText(text);
        alert('Digest copied to clipboard!');
    };

    const emailDraft = () => {
        if (digestJobs.length === 0) return;

        const subject = encodeURIComponent(`My 9AM Job Digest - ${getFormattedDate()}`);
        const body = encodeURIComponent(
            `Here are your top matched jobs for today:\n\n` +
            digestJobs.map((job, i) =>
                `${i + 1}. ${job.title} at ${job.company}\n` +
                `   ${job.location} (${job.mode}) | ${job.salaryRange}\n` +
                `   Apply: ${job.applyUrl}\n`
            ).join('\n')
        );

        window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    };

    if (!isGenerated) {
        return (
            <div className="container">
                <header className="context-header mb-40">
                    <h1>Daily Digest</h1>
                    <p className="subtext">Your 9AM briefing.</p>
                </header>
                <div className="empty-state" style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    height: '400px', backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius)', border: '1px dashed var(--color-border)'
                }}>
                    <h3 className="mb-16" style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                        Ready for your briefing?
                    </h3>
                    <p className="subtext" style={{ maxWidth: '400px', textAlign: 'center', marginBottom: 'var(--space-24)' }}>
                        Generate a curated list of the top 10 jobs matched to your profile for {getFormattedDate()}.
                    </p>
                    <Button variant="primary" onClick={generateDigest}>
                        Generate Today's 9AM Digest (Simulated)
                    </Button>
                    <p style={{ marginTop: 'var(--space-16)', fontSize: '12px', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                        Demo Mode: Daily 9AM trigger simulated manually.
                    </p>
                </div>

                {navigateUpdates(recentUpdates)}
            </div>
        );
    }

    return (
        <div className="container">
            <header className="context-header mb-40" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1>Daily Digest</h1>
                    <p className="subtext">{getFormattedDate()}</p>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                    <Button variant="secondary" onClick={copyDigest}>Copy Digest to Clipboard</Button>
                    <Button variant="secondary" onClick={emailDraft}>Create Email Draft</Button>
                </div>
            </header>

            <div style={{
                backgroundColor: 'white',
                padding: 'var(--space-40)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--color-border)',
                maxWidth: '800px',
                margin: '0 auto var(--space-64) auto',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}>
                <div style={{
                    borderBottom: '1px solid var(--color-border)',
                    paddingBottom: 'var(--space-24)',
                    marginBottom: 'var(--space-24)',
                    textAlign: 'center'
                }}>
                    <h2 style={{ fontSize: '24px', fontFamily: 'var(--font-serif)', color: 'var(--color-accent)' }}>
                        Top 10 Jobs For You — 9AM Digest
                    </h2>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>
                        {getFormattedDate()}
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
                    {digestJobs.map((job, index) => (
                        <div key={job.id} style={{
                            display: 'flex',
                            gap: 'var(--space-16)',
                            borderBottom: index < digestJobs.length - 1 ? '1px solid #f0f0f0' : 'none',
                            paddingBottom: index < digestJobs.length - 1 ? 'var(--space-24)' : 0
                        }}>
                            <div style={{
                                fontSize: '24px',
                                fontWeight: 700,
                                color: '#e0e0e0',
                                fontFamily: 'var(--font-serif)',
                                width: '40px',
                                flexShrink: 0
                            }}>
                                {String(index + 1).padStart(2, '0')}
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '18px', margin: '0 0 4px 0' }}>
                                    <a href={job.applyUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'var(--color-text)' }}>
                                        {job.title}
                                    </a>
                                </h3>
                                <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', fontWeight: 500, marginBottom: '8px' }}>
                                    {job.company} • {job.location} ({job.mode})
                                </div>
                                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                                    <span style={{ backgroundColor: '#f5f5f5', padding: '2px 8px', borderRadius: '4px' }}>{job.salaryRange}</span>
                                    <span style={{ backgroundColor: '#f5f5f5', padding: '2px 8px', borderRadius: '4px' }}>{job.experience}</span>
                                    {/* Simulated Match Score Badge */}
                                    <span style={{ backgroundColor: 'rgba(75, 110, 75, 0.1)', color: 'var(--color-success)', padding: '2px 8px', borderRadius: '4px' }}>
                                        9{Math.floor(Math.random() * 10)}% Match
                                    </span>
                                </div>
                            </div>
                            <div>
                                <Button variant="secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => window.open(job.applyUrl, '_blank')}>
                                    Apply
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{
                    borderTop: '1px solid var(--color-border)',
                    paddingTop: 'var(--space-24)',
                    marginTop: 'var(--space-40)',
                    textAlign: 'center',
                    fontSize: '13px',
                    color: 'var(--color-text-secondary)'
                }}>
                    This digest was generated based on your preferences. <br />
                    End of digest. See you tomorrow at 9AM.
                </div>
            </div>

            {navigateUpdates(recentUpdates)}
        </div>
    );
};

const navigateUpdates = (recentUpdates: { job: Job, status: string, date: string }[]) => {
    if (recentUpdates.length === 0) return null;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', marginBottom: 'var(--space-64)' }}>
            <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-24)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-8)' }}>
                Recent Status Updates
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
                {recentUpdates.map((update, index) => (
                    <div key={index} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: 'var(--space-16)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius)', border: '1px solid var(--color-border)'
                    }}>
                        <div>
                            <div style={{ fontWeight: 600 }}>{update.job.title}</div>
                            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{update.job.company}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{
                                fontWeight: 600,
                                color: update.status === 'Applied' ? 'var(--color-accent)' :
                                    update.status === 'Selected' ? 'var(--color-success)' :
                                        update.status === 'Rejected' ? 'var(--color-warning)' : 'var(--color-text)'
                            }}>
                                {update.status}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                                {new Date(update.date).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
