export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: Date;
}

export interface FeatureCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    variant: 'red' | 'blue';
}

export interface NavItem {
    label: string;
    href: string;
}