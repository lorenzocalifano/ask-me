import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { ArrowLeft, Smile, Frown, Meh, Zap, CloudRain, Heart, Loader2, MapPin } from 'lucide-react';
import './AskMe.css';

const moods = [
    { id: 'happy', icon: Smile, label: 'Happy', color: 'bg-pink-500', shadow: 'shadow-pink-500/50' },
    { id: 'neutral', icon: Meh, label: 'Meh', color: 'bg-purple-500', shadow: 'shadow-purple-500/50' },
    { id: 'sad', icon: Frown, label: 'Sad', color: 'bg-blue-500', shadow: 'shadow-blue-500/50' },
    { id: 'energetic', icon: Zap, label: 'Hype', color: 'bg-yellow-400', shadow: 'shadow-yellow-400/50' },
    { id: 'tired', icon: CloudRain, label: 'Tired', color: 'bg-zinc-600', shadow: 'shadow-zinc-500/50' },
    { id: 'grateful', icon: Heart, label: 'Blessed', color: 'bg-red-500', shadow: 'shadow-red-500/50' },
];

const AskMeEntry = () => {
    const navigate = useNavigate();
    const [selectedMood, setSelectedMood] = useState(null);
    const [note, setNote] = useState('');
    const [location, setLocation] = useState('');
    const [status, setStatus] = useState('idle');

    // Get Location
    const handleGetLocation = () => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation(`${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`);
            },
            () => setLocation('Location blocked')
        );
    };

    const handleSave = async () => {
        if (!selectedMood) return;
        setStatus('saving');
        try {
            const { error } = await supabase
                .from('emotion_logs')
                .insert([{
                    mood: selectedMood,
                    note: note,
                    location: location,
                    created_at: new Date().toISOString()
                }]);

            if (error) throw error;

            setStatus('success');
            setTimeout(() => navigate('/ask-me'), 1000);
        } catch (error) {
            console.error(error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <div className="am-entry-container">

            {/* Header - Constrained */}
            <div className="am-header w-full max-w-md mb-12">
                <button
                    onClick={() => navigate('/ask-me')}
                    className="am-back-btn"
                >
                    <ArrowLeft size={24} />
                </button>
                <div className="am-header-text">
                    <span className="am-header-subtitle">New Entry</span>
                    <h1 className="am-header-title">
                        LOG IT
                    </h1>
                </div>
            </div>

            {/* Main Content Container - Centered */}
            <div className="am-entry-content">

                {/* 1. Details First */}
                <div>
                    <label className="text-2xl font-black text-white mb-4 block tracking-tight">Cosa è successo?</label>
                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Racconta questo momento..."
                        className="am-textarea"
                    />

                    <button
                        onClick={handleGetLocation}
                        className={`am-location-btn ${location ? 'am-location-btn-active' : 'bg-transparent text-zinc-500 hover:text-white'}`}
                    >
                        <MapPin size={12} />
                        {location || "Aggiungi posizione"}
                    </button>
                </div>

                {/* 2. Mood Grid - Compact */}
                <div>
                    <label className="text-2xl font-black text-white mb-4 block tracking-tight">Come ti senti?</label>
                    <div className="am-mood-grid">
                        {moods.map((m) => {
                            const Icon = m.icon;
                            const isSelected = selectedMood === m.id;
                            return (
                                <button
                                    key={m.id}
                                    onClick={() => setSelectedMood(m.id)}
                                    // Use mapped classes + dynamic utility
                                    className={`
                                        am-mood-btn
                                        ${isSelected
                                            ? `${m.color} text-black scale-[1.05] shadow-[0_0_20px_rgba(0,0,0,0.5)] z-10`
                                            : 'am-mood-btn-inactive'
                                        }
                                    `}
                                >
                                    <Icon size={32} strokeWidth={2.5} />
                                    <span className="text-[10px] font-black uppercase tracking-wide">{m.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Spacer for fixed button */}
            <div className="h-32"></div>

            {/* Floating Save Button */}
            <div className="am-save-btn-container">
                <button
                    disabled={!selectedMood || status === 'saving' || status === 'success'}
                    onClick={handleSave}
                    className={`
                        am-save-btn
                        ${status === 'success'
                            ? 'am-save-btn-success'
                            : 'am-save-btn-ready'
                        }
                    `}
                >
                    {status === 'saving' ? <Loader2 className="animate-spin" /> :
                        status === 'success' ? 'SAVED' : 'SAVE MOMENT'}
                </button>
            </div>

        </div>
    );
};

export default AskMeEntry;
