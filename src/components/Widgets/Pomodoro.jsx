import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';

const Pomodoro = () => {
    const [minutes, setMinutes] = useState(25);
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus' or 'break'

    useEffect(() => {
        let interval = null;
        if (isActive) {
            interval = setInterval(() => {
                if (seconds === 0) {
                    if (minutes === 0) {
                        setIsActive(false);
                        // Optional: Play a sound here
                    } else {
                        setMinutes(minutes - 1);
                        setSeconds(59);
                    }
                } else {
                    setSeconds(seconds - 1);
                }
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, minutes, seconds]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        if (mode === 'focus') {
            setMinutes(25);
        } else {
            setMinutes(5);
        }
        setSeconds(0);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setSeconds(0);
        if (newMode === 'focus') setMinutes(25);
        else setMinutes(5);
    };

    return (
        <div className="tool-box" style={{ minHeight: '300px', alignItems: 'center', justifyContent: 'center' }}>
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => switchMode('focus')}
                    className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors ${mode === 'focus' ? 'bg-purple-600 text-white' : 'bg-transparent text-gray-400 hover:text-white'}`}
                    style={{
                        backgroundColor: mode === 'focus' ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
                        color: mode === 'focus' ? '#a78bfa' : '#9ca3af',
                        border: mode === 'focus' ? '1px solid #8b5cf6' : '1px solid transparent'
                    }}
                >
                    <Brain size={18} /> Focus
                </button>
                <button
                    onClick={() => switchMode('break')}
                    className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors`}
                    style={{
                        backgroundColor: mode === 'break' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                        color: mode === 'break' ? '#34d399' : '#9ca3af',
                        border: mode === 'break' ? '1px solid #10b981' : '1px solid transparent'
                    }}
                >
                    <Coffee size={18} /> Break
                </button>
            </div>

            <div className="text-7xl font-mono font-bold mb-8 text-white tabular-nums tracking-widest">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>

            <div className="flex gap-4">
                <button
                    onClick={toggleTimer}
                    className="p-4 rounded-full bg-white text-black hover:scale-110 transition-transform"
                    style={{ width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', color: 'black', border: 'none', cursor: 'pointer' }}
                >
                    {isActive ? <Pause size={28} fill="black" /> : <Play size={28} fill="black" />}
                </button>

                <button
                    onClick={resetTimer}
                    className="p-4 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
                    style={{ width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)', cursor: 'pointer', border: 'none' }}
                >
                    <RotateCcw size={24} />
                </button>
            </div>
        </div>
    );
};

export default Pomodoro;
