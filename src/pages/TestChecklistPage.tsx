import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface ChecklistItem {
    id: string;
    label: string;
    tooltip?: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
    { id: 'prefs_persist', label: 'Preferences persist after refresh', tooltip: 'Change settings, refresh page, verify settings remain.' },
    { id: 'match_score', label: 'Match score calculates correctly', tooltip: 'Verify newer/SDE jobs get higher scores in simulated digest.' },
    { id: 'show_matches', label: '"Show only matches" toggle works', tooltip: 'Test searching and filtering reduce the list.' },
    { id: 'save_persist', label: 'Save job persists after refresh', tooltip: 'Save a job, refresh, check Saved page.' },
    { id: 'apply_newtab', label: 'Apply opens in new tab', tooltip: 'Click Apply, verify new tab opens.' },
    { id: 'status_persist', label: 'Status update persists after refresh', tooltip: 'Change status, refresh, verify status remains.' },
    { id: 'status_filter', label: 'Status filter works correctly', tooltip: 'Filter by Applied/Rejected/etc.' },
    { id: 'digest_top10', label: 'Digest generates top 10 by score', tooltip: 'Generate digest, count items.' },
    { id: 'digest_persist', label: 'Digest persists for the day', tooltip: 'Refresh digest page, verify same list.' },
    { id: 'no_console_errors', label: 'No console errors on main pages', tooltip: 'Open DevTools, navigate pages, check Console.' },
];

export const TestChecklistPage: React.FC = () => {
    const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const stored = localStorage.getItem('testChecklistStatus');
        if (stored) {
            setCheckedItems(JSON.parse(stored));
        }
    }, []);

    const toggleItem = (id: string) => {
        const newChecked = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newChecked);
        localStorage.setItem('testChecklistStatus', JSON.stringify(newChecked));
    };

    const handleReset = () => {
        setCheckedItems({});
        localStorage.removeItem('testChecklistStatus');
    };

    const passedCount = Object.values(checkedItems).filter(Boolean).length;
    const allPassed = passedCount === CHECKLIST_ITEMS.length;

    return (
        <div className="container">
            <header className="context-header mb-40">
                <h1>Test Checklist</h1>
                <p className="subtext">Verify system integrity before shipping.</p>
            </header>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Card className="mb-40" style={{
                    border: allPassed ? '1px solid var(--color-success)' : '1px solid var(--color-border)',
                    backgroundColor: allPassed ? 'rgba(75, 181, 67, 0.05)' : 'var(--color-surface)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
                        <h2 style={{ fontSize: '24px', color: allPassed ? 'var(--color-success)' : 'var(--color-text)' }}>
                            Tests Passed: {passedCount} / {CHECKLIST_ITEMS.length}
                        </h2>
                        {passedCount > 0 && (
                            <Button variant="secondary" onClick={handleReset} style={{ fontSize: '12px', padding: '4px 12px' }}>
                                Reset Test Status
                            </Button>
                        )}
                    </div>

                    {!allPassed && (
                        <div style={{
                            padding: '12px',
                            backgroundColor: 'var(--color-warning)',
                            color: 'white',
                            borderRadius: 'var(--radius)',
                            fontWeight: 500,
                            marginBottom: 'var(--space-24)'
                        }}>
                            Resolve all issues before shipping.
                        </div>
                    )}

                    {allPassed && (
                        <div style={{
                            padding: '12px',
                            backgroundColor: 'var(--color-success)',
                            color: 'white',
                            borderRadius: 'var(--radius)',
                            fontWeight: 500,
                            marginBottom: 'var(--space-24)'
                        }}>
                            System ready for shipment. Proceed to /jt/08-ship.
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
                        {CHECKLIST_ITEMS.map(item => (
                            <label key={item.id} style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px',
                                padding: '12px',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s',
                                backgroundColor: checkedItems[item.id] ? '#f9f9f9' : 'transparent'
                            }}>
                                <input
                                    type="checkbox"
                                    checked={!!checkedItems[item.id]}
                                    onChange={() => toggleItem(item.id)}
                                    style={{ marginTop: '4px', width: '16px', height: '16px', cursor: 'pointer' }}
                                />
                                <div>
                                    <div style={{
                                        fontWeight: 500,
                                        color: checkedItems[item.id] ? 'var(--color-text-secondary)' : 'var(--color-text)',
                                        textDecoration: checkedItems[item.id] ? 'line-through' : 'none'
                                    }}>
                                        {item.label}
                                    </div>
                                    {item.tooltip && (
                                        <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                                            {item.tooltip}
                                        </div>
                                    )}
                                </div>
                            </label>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
