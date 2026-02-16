import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { jobData } from '../data/jobData';
import type { Job } from '../types/Job';
import { X } from 'lucide-react';

type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';

interface StatusRecord {
    status: JobStatus;
    date: string;
}

export const DashboardPage: React.FC = () => {
    const [jobs, setJobs] = useState<Job[]>(jobData);
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [modeFilter, setModeFilter] = useState('');
    const [skillsFilter, setSkillsFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [jobStatuses, setJobStatuses] = useState<Record<string, StatusRecord>>({});
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Load statuses from local storage on mount
    useEffect(() => {
        const stored = localStorage.getItem('jobStatuses');
        if (stored) {
            setJobStatuses(JSON.parse(stored));
        }
    }, []);

    // Filter logic
    useEffect(() => {
        let filtered = jobData;

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(job =>
                job.title.toLowerCase().includes(term) ||
                job.company.toLowerCase().includes(term)
            );
        }

        if (locationFilter) {
            filtered = filtered.filter(job => job.location === locationFilter);
        }

        if (modeFilter) {
            filtered = filtered.filter(job => job.mode === modeFilter);
        }

        if (skillsFilter) {
            filtered = filtered.filter(job => job.skills.includes(skillsFilter));
        }

        if (statusFilter) {
            filtered = filtered.filter(job => {
                const currentStatus = jobStatuses[job.id]?.status || 'Not Applied';
                return currentStatus === statusFilter;
            });
        }

        setJobs(filtered);
    }, [searchTerm, locationFilter, modeFilter, skillsFilter, statusFilter, jobStatuses]);

    const handleSave = (id: string) => {
        const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        if (!saved.includes(id)) {
            localStorage.setItem('savedJobs', JSON.stringify([...saved, id]));
            alert('Job saved!');
        } else {
            alert('Job already saved.');
        }
    };

    const updateStatus = (id: string, newStatus: JobStatus) => {
        const updatedStatuses = {
            ...jobStatuses,
            [id]: { status: newStatus, date: new Date().toISOString() }
        };
        setJobStatuses(updatedStatuses);
        localStorage.setItem('jobStatuses', JSON.stringify(updatedStatuses));

        setToastMessage(`Status updated: ${newStatus}`);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleApply = (id: string, url: string) => {
        window.open(url, '_blank');
        updateStatus(id, 'Applied');
    };

    // Get unique locations, modes and skills for filters
    const uniqueLocations = Array.from(new Set(jobData.map(j => j.location))).sort();
    const uniqueModes = Array.from(new Set(jobData.map(j => j.mode))).sort();
    const uniqueSkills = Array.from(new Set(jobData.flatMap(j => j.skills))).sort();
    const uniqueStatuses: JobStatus[] = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

    const getStatusStyle = (status: JobStatus) => {
        switch (status) {
            case 'Applied': return { color: '#ffffff', bg: 'var(--color-accent)', border: 'var(--color-accent)' };
            case 'Rejected': return { color: '#ffffff', bg: 'var(--color-warning)', border: 'var(--color-warning)' };
            case 'Selected': return { color: '#ffffff', bg: 'var(--color-success)', border: 'var(--color-success)' };
            default: return { color: 'var(--color-text-secondary)', bg: 'transparent', border: 'var(--color-border)' };
        }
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
                <h1>Dashboard</h1>
                <p className="subtext">Your daily job discovery hub.</p>
            </header>

            {/* Filter Bar */}
            <div className="filter-bar mb-40">
                <input
                    type="text"
                    placeholder="Search role or company..."
                    className="filter-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select className="filter-select" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
                    <option value="">All Locations</option>
                    {uniqueLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
                <select className="filter-select" value={modeFilter} onChange={(e) => setModeFilter(e.target.value)}>
                    <option value="">All Modes</option>
                    {uniqueModes.map(mode => <option key={mode} value={mode}>{mode}</option>)}
                </select>
                <select className="filter-select" value={skillsFilter} onChange={(e) => setSkillsFilter(e.target.value)}>
                    <option value="">All Skills</option>
                    {uniqueSkills.map(skill => <option key={skill} value={skill}>{skill}</option>)}
                </select>
                <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">All Statuses</option>
                    {uniqueStatuses.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
            </div>

            {/* Job Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-24)' }}>
                {jobs.map(job => {
                    const currentStatus = jobStatuses[job.id]?.status || 'Not Applied';
                    const statusStyle = getStatusStyle(currentStatus);

                    return (
                        <Card key={job.id} className="job-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-16)' }}>
                                <div>
                                    <h3 style={{ fontSize: '18px', margin: '0 0 4px 0', color: 'var(--color-text)' }}>{job.title}</h3>
                                    <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{job.company}</div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                    {currentStatus !== 'Not Applied' && (
                                        <span className="badge" style={{ backgroundColor: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
                                            {currentStatus}
                                        </span>
                                    )}
                                    <span className="badge badge-default" style={{ height: 'fit-content' }}>{job.source}</span>
                                </div>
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

                            <div style={{ marginBottom: 'var(--space-24)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Status:</span>
                                <select
                                    value={currentStatus}
                                    onChange={(e) => updateStatus(job.id, e.target.value as JobStatus)}
                                    style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        border: `1px solid ${statusStyle.border}`,
                                        fontSize: '12px',
                                        color: currentStatus === 'Not Applied' ? 'var(--color-text)' : statusStyle.color,
                                        backgroundColor: currentStatus === 'Not Applied' ? 'var(--color-surface)' : statusStyle.bg,
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        outline: 'none'
                                    }}
                                >
                                    {uniqueStatuses.map(status => (
                                        <option key={status} value={status} style={{ backgroundColor: 'white', color: 'black' }}>{status}</option>
                                    ))}
                                </select>
                            </div>

                            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-24)', fontStyle: 'italic' }}>
                                Posted {job.postedDaysAgo} days ago
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                                <Button variant="secondary" style={{ flex: 1, fontSize: '14px' }} onClick={() => setSelectedJob(job)}>View</Button>
                                <Button variant="secondary" style={{ flex: 1, fontSize: '14px' }} onClick={() => handleSave(job.id)}>Save</Button>
                                <Button variant="primary" style={{ flex: 1, fontSize: '14px' }} onClick={() => handleApply(job.id, job.applyUrl)}>Apply</Button>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Job Detail Modal */}
            {selectedJob && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'var(--color-surface)',
                        padding: 'var(--space-40)',
                        borderRadius: 'var(--radius)',
                        maxWidth: '600px',
                        width: '90%',
                        maxHeight: '90vh',
                        overflowY: 'auto',
                        position: 'relative'
                    }}>
                        <button
                            onClick={() => setSelectedJob(null)}
                            style={{ position: 'absolute', top: '16px', right: '16px', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                            <X />
                        </button>

                        <h2 style={{ fontSize: '24px', marginBottom: 'var(--space-8)' }}>{selectedJob.title}</h2>
                        <h4 style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-24)' }}>{selectedJob.company}</h4>

                        <div style={{ marginBottom: 'var(--space-24)', lineHeight: '1.6' }}>
                            <p>{selectedJob.description}</p>
                        </div>

                        <h5 style={{ fontSize: '16px', marginBottom: 'var(--space-16)' }}>Key Skills</h5>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 'var(--space-40)' }}>
                            {selectedJob.skills.map(skill => (
                                <span key={skill} className="badge badge-default">{skill}</span>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--space-16)', justifyContent: 'flex-end' }}>
                            <Button variant="secondary" onClick={() => handleSave(selectedJob.id)}>Save for Later</Button>
                            <Button variant="primary" onClick={() => handleApply(selectedJob.id, selectedJob.applyUrl)}>Apply Now</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

