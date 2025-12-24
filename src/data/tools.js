import {
    Sparkles,
    Music,
    Cloud,
    BrainCircuit,
    Search,
    Database,
    FileText,
    Github
} from 'lucide-react';

export const tools = [
    {
        id: 'gemini',
        name: 'Gemini',
        url: 'https://gemini.google.com',
        description: 'Google’s most capable AI model',
        icon: Sparkles,
        gradient: 'linear-gradient(135deg, #4285F4, #9B72CB)' // Blue to Purple
    },
    {
        id: 'suno',
        name: 'Suno',
        url: 'https://suno.com',
        description: 'Make music with AI',
        icon: Music,
        gradient: 'linear-gradient(135deg, #FF512F, #DD2476)' // Orange to Red (approx)
    },
    {
        id: 'netlify',
        name: 'Netlify',
        url: 'https://www.netlify.com',
        description: 'Build, deploy, and scale',
        icon: Cloud,
        gradient: 'linear-gradient(135deg, #00C7B7, #25D366)' // Teal to Green
    },
    {
        id: 'claude',
        name: 'Claude',
        url: 'https://claude.ai',
        description: 'Anthropic’s next-gen assistant',
        icon: BrainCircuit,
        gradient: 'linear-gradient(135deg, #D97706, #B45309)' // Amber/Orange
    },
    {
        id: 'perplexity',
        name: 'Perplexity',
        url: 'https://www.perplexity.ai',
        description: 'AI-powered answer engine',
        icon: Search,
        gradient: 'linear-gradient(135deg, #2DD4BF, #3B82F6)' // Teal to Blue
    },
    {
        id: 'supabase',
        name: 'Supabase',
        url: 'https://supabase.com',
        description: 'Open Source Firebase alternative',
        icon: Database,
        gradient: 'linear-gradient(135deg, #3ECF8E, #34D399)' // Supabase Green
    },
    {
        id: 'notion',
        name: 'Notion',
        url: 'https://www.notion.so',
        description: 'All-in-one workspace',
        icon: FileText,
        gradient: 'linear-gradient(135deg, #9CA3AF, #4B5563)' // Gray
    },
    {
        id: 'github',
        name: 'GitHub',
        url: 'https://github.com',
        description: 'Where the world builds software',
        icon: Github,
        gradient: 'linear-gradient(135deg, #374151, #111827)' // Dark Gray
    }
];
