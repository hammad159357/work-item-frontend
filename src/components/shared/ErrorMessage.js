import React from 'react';

export default function ErrorMessage({ message, className = '' }) {
    if (!message) return null;
    return (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#c53030' }} className={className}>
            {message}
        </div>
    );
}
