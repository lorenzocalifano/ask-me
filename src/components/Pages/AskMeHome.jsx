import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { Plus, ArrowLeft, MapPin, Flame } from 'lucide-react';
import './AskMe.css';

const AskMeHome = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        total: 0,
        topMood: '...',
        percentLogged: 0,
        streak: 0
    });
    const [history, setHistory] = useState([]);

    // Fetch Data
    useEffect(() => {
        const fetchData = async () => {
            const { data, error } = await supabase
                .from('emotion_logs')
                .select('*')
                .order('created_at', { ascending: false });

            if (!error && data) {
                setHistory(data);
                calculateStats(data);
            }
        };
        fetchData();
    }, []);

    const calculateStats = (data) => {
        if (!data.length) return;

        // 1. Total
        const total = data.length;

        // 2. Top Mood + Streak
        const counts = {};
        data.forEach(d => counts[d.mood] = (counts[d.mood] || 0) + 1);
        const topMood = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

        const now = new Date();
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

        const currentMonthLogs = data.filter(d => {
            const logDate = new Date(d.created_at);
            return logDate.getMonth() === now.getMonth() && logDate.getFullYear() === now.getFullYear();
        });

        const uniqueDaysSet = new Set(currentMonthLogs.map(d => new Date(d.created_at).toDateString()));
        const percentLogged = Math.round((uniqueDaysSet.size / daysInMonth) * 100);

        // Streak logic
        const uniqueDates = [...new Set(data.map(d => new Date(d.created_at).toISOString().split('T')[0]))].sort().reverse();
        let currentStreak = 0;
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

        if (uniqueDates.includes(today) || uniqueDates.includes(yesterday)) {
            let checkDate = new Date();
            if (!uniqueDates.includes(today)) checkDate.setDate(checkDate.getDate() - 1);
            while (true) {
                const dateString = checkDate.toISOString().split('T')[0];
                if (uniqueDates.includes(dateString)) {
                    currentStreak++;
                    checkDate.setDate(checkDate.getDate() - 1);
                } else {
                    break;
                }
            }
        }

        setStats({
            total,
            topMood,
            percentLogged,
            streak: currentStreak
        });
    };

    return (
        <div className="am-container">

            <div className="am-max-width">

                {/* Header */}
                <div className="am-header">
                    <button
                        onClick={() => navigate('/')}
                        className="am-back-btn"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div className="am-header-text">
                        <h1 className="am-header-subtitle">Life Tracker</h1>
                        <span className="am-header-title">
                            HOME
                        </span>
                    </div>
                </div>

                {/* Narrative Stats Block */}
                <div className="am-stats-container">

                    {/* Month Stat */}
                    <div className="am-stat-block">
                        <p className="am-stat-label">Mese corrente</p>
                        <h2 className="am-stat-value">
                            Hai tracciato il <span className="am-stat-highlight-pink">{stats.percentLogged}%</span> dei giorni.
                        </h2>
                    </div>

                    {/* Mood Stat */}
                    <div className="am-stat-block">
                        <p className="am-stat-label">Vibe Check</p>
                        <h2 className="am-stat-value">
                            Ti sei sentito principalmente <span className="am-stat-highlight-purple">{stats.topMood}</span>.
                        </h2>
                    </div>

                    {/* Streak Card */}
                    <div className="am-streak-card">
                        {/* Ambient Glow */}
                        <div className="am-streak-glow" />

                        <div className="relative z-10">
                            <p className="am-stat-label">Fire Streak</p>
                            <h2 className="text-5xl font-black uppercase text-white">
                                {stats.streak} <span className="text-2xl text-zinc-600">giorni</span>
                            </h2>
                        </div>

                        <div className="relative z-10 w-20 h-20 flex items-center justify-center">
                            {/* Dynamic Fire */}
                            <div
                                className="absolute bg-orange-500 rounded-full blur-xl transition-all duration-1000 animate-pulse"
                                style={{
                                    width: `${Math.min(40 + stats.streak * 5, 100)}%`,
                                    height: `${Math.min(40 + stats.streak * 5, 100)}%`,
                                    opacity: stats.streak > 0 ? 0.4 : 0
                                }}
                            />
                            <Flame
                                strokeWidth={0}
                                fill="orange"
                                className={`transition-all duration-500 ${stats.streak > 0 ? 'text-orange-500 drop-shadow-[0_0_15px_rgba(255,165,0,0.5)]' : 'text-zinc-800'}`}
                                style={{
                                    transform: `scale(${Math.min(1 + stats.streak * 0.05, 1.4)})`
                                }}
                                size={56}
                            />
                        </div>
                    </div>

                    {/* Meme Quote */}
                    <div className="am-meme-box">
                        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Diagnosi AI</p>
                        <h2 className="am-meme-text">
                            "Hai bisogno di una seduta psicologica."
                        </h2>
                    </div>
                </div>

                {/* Archive Feed */}
                <div className="am-feed-container">
                    <h3 className="am-feed-label">Cronologia Ricordi</h3>
                    <div className="am-feed-list">
                        {history.map((log) => (
                            <div key={log.id} className="am-log-item">
                                <div className="am-timeline-dot" />

                                <div className="am-log-content">
                                    <div className="am-log-header">
                                        <span className="am-log-date">
                                            {new Date(log.created_at).toLocaleDateString([], { day: 'numeric', month: 'long' })}
                                        </span>
                                        {log.location && (
                                            <span className="am-log-location">
                                                <MapPin size={10} /> {log.location}
                                            </span>
                                        )}
                                    </div>

                                    <p className="am-log-note">
                                        {log.note || <span className="italic text-zinc-600">Nessun dettaglio...</span>}
                                    </p>

                                    <div className="mt-1">
                                        <span className="am-log-mood">
                                            {log.mood}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* FAB */}
            <div className="am-fab-container">
                <button
                    onClick={() => navigate('/ask-me/new')}
                    className="am-fab"
                >
                    <Plus size={40} strokeWidth={3} />
                </button>
            </div>
        </div>
    );
};

export default AskMeHome;
