import React from 'react';

export default function LoadingState({ message = 'Loading...', className = '' }) {
    return (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#718096' }} className={className}>
            {message}
        </div>
    );
}
