export interface Experience {
    id: number;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    achievements: string[];
    technologies: string[];
}

export interface Project {
    id: number;
    name: string;
    description: string;
    features: string[];
    technologies: string[];
    link?: string;
    github?: string;
}

export interface Skill {
    name: string;
    category: 'frontend' | 'backend' | 'database' | 'tools' | 'testing';
    proficiency?: number;
}

export interface Education {
    id: number;
    degree: string;
    institution: string;
    specialty?: string;
    startDate: string;
    endDate: string;
}

export interface Certification {
    id: number;
    name: string;
    issuer: string;
    date?: string;
}

export interface ContactInfo {
    email: string;
    phone: string;
    github: string;
    location: string;
    birthDate: string;
}
