import React, { useState, useEffect } from 'react';

export default function AnimatedCounter({ end, duration = 2000, prefix = '', suffix = '' }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                }
            },
            { threshold: 0.5 }
        );

        const el = document.getElementById(`counter-${end}`);
        if (el) observer.observe(el);

        return () => observer.disconnect();
    }, [end, started]);

    useEffect(() => {
        if (!started) return;

        let startTime;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.floor(eased * end));
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }, [started, end, duration]);

    return (
        <span id={`counter-${end}`} className="tabular-nums">
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}
