import React, { useState } from 'react';

const LinkCard = ({ tool }) => {
    const Icon = tool.icon;
    const [isHovered, setIsHovered] = useState(false);

    return (
        <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-box"
            style={{
                boxShadow: isHovered ? `0 20px 50px -10px ${extractColorFromGradient(tool.gradient)}40` : 'none',
                borderColor: isHovered ? `${extractColorFromGradient(tool.gradient)}66` : 'rgba(255,255,255,0.08)'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="box-header">
                <div
                    className="icon-wrapper"
                    style={{ background: tool.gradient }}
                >
                    <Icon size={28} color="#ffffff" strokeWidth={2} />
                </div>
            </div>

            <div>
                <h3 className="box-title">
                    {tool.name}
                </h3>
                <p className="box-desc">
                    {tool.description}
                </p>
            </div>
        </a>
    );
};

// Helper: extremely naive way to pick a color from the gradient string for the shadow 
// input: "linear-gradient(135deg, #4285F4, #9B72CB)" -> output: "#4285F4"
function extractColorFromGradient(gradient) {
    const match = gradient.match(/#(?:[0-9a-fA-F]{3}){1,2}/);
    return match ? match[0] : '#ffffff';
}

export default LinkCard;
