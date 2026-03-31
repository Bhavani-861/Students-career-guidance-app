import React from 'react';

export default function GlassCard({ children, className = '', hover = true, onClick, padding = 'p-6' }) {
    return (
        <div
            onClick={onClick}
            className={`
        glass-card ${padding}
        ${hover ? 'hover:translate-y-[-4px] hover:shadow-lg hover:shadow-primary-500/10' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        transition-all duration-300
        ${className}
      `}
        >
            {children}
        </div>
    );
}
