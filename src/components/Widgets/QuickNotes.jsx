import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';

const QuickNotes = () => {
    const [note, setNote] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedNote = localStorage.getItem('quickNotes');
        if (savedNote) setNote(savedNote);
    }, []);

    const handleChange = (e) => {
        const newVal = e.target.value;
        setNote(newVal);
        setSaved(false);
        localStorage.setItem('quickNotes', newVal);
    };

    // Visual feedback for auto-save (simulated since we save on every keystroke really)
    useEffect(() => {
        const timeout = setTimeout(() => {
            setSaved(true);
        }, 1000);
        return () => clearTimeout(timeout);
    }, [note]);

    return (
        <div className="tool-box h-full flex flex-col" style={{ minHeight: '300px' }}>
            <div className="box-header flex justify-between items-center mb-4">
                <h3 className="box-title" style={{ margin: 0 }}>Quick Notes</h3>
                {saved ? (
                    <span className="text-xs text-green-400 flex items-center gap-1" style={{ color: '#34d399', fontSize: '0.8rem' }}>
                        Saved
                    </span>
                ) : (
                    <span className="text-xs text-gray-500" style={{ color: '#6b7280', fontSize: '0.8rem' }}>
                        Saving...
                    </span>
                )}
            </div>

            <textarea
                value={note}
                onChange={handleChange}
                placeholder="Type your ideas here..."
                className="w-full flex-1 bg-transparent text-gray-200 resize-none outline-none font-mono text-sm leading-relaxed"
                style={{
                    width: '100%',
                    flex: 1,
                    background: 'rgba(0,0,0,0.2)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    padding: '1rem',
                    color: '#e2e8f0',
                    fontFamily: "'Menlo', 'Monaco', 'Courier New', monospace",
                    fontSize: '0.9rem',
                    lineHeight: '1.6',
                    resize: 'none',
                    outline: 'none'
                }}
            />
        </div>
    );
};

export default QuickNotes;
