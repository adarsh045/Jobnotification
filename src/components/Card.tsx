import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    title?: string;
    className?: string;
}

export const Card: React.FC<CardProps> = ({
    children,
    title,
    className = '',
    ...props
}) => {
    return (
        <div className={`card ${className}`} {...props}>
            {title && (
                <h3 style={{ marginTop: 0, marginBottom: 'var(--space-16)', fontSize: '20px' }}>
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
};
