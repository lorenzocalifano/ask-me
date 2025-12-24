import React from 'react';
import { useNavigate } from 'react-router-dom';
import { tools } from '../../data/tools';
import LinkCard from './LinkCard';

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <main className="container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            maxWidth: '1200px'
        }}>

            {/* "Chiedimi come sto" Card */}
            <div style={{
                width: '100%',
                marginBottom: '32px',
                padding: '1px', // Fine border
                borderRadius: '16px',
                // Pink gradient border
                background: 'linear-gradient(135deg, #ec4899, #be185d)',
                boxShadow: '0 0 20px -5px rgba(236, 72, 153, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
            }}
                className="hover:scale-[1.02] group"
                onClick={() => navigate('/ask-me')}
            >
                <div style={{
                    background: '#000000', // Black background
                    borderRadius: '15px', // Slightly less than parent
                    padding: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '100%'
                }}>
                    <div>
                        <h2 style={{
                            fontSize: '24px',
                            fontWeight: 'bold',
                            margin: '0 0 8px 0',
                            // White to Pink gradient text
                            background: 'linear-gradient(to right, #ffffff, #f472b6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            Chiedimi come sto
                        </h2>
                        <p style={{ margin: 0, color: '#d1d5db', fontSize: '16px' }}>
                            Traccia il tuo percorso, documenta la tua vita.
                        </p>
                    </div>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(236, 72, 153, 0.1)', // Pinkish tint
                        border: '1px solid rgba(236, 72, 153, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="tools-grid">
                {tools.map((tool) => (
                    <LinkCard key={tool.id} tool={tool} />
                ))}
            </div>
        </main>
    );
};

export default Dashboard;
