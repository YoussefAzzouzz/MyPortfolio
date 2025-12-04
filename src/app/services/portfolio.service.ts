import { Injectable } from '@angular/core';
import { Experience, Project, Skill, Education, Certification, ContactInfo } from '../models/portfolio.models';

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {

    getContactInfo(): ContactInfo {
        return {
            email: 'youssef.azzouz.dev@gmail.com',
            phone: '25168014',
            github: 'github.com/YoussefAzzouz',
            location: 'Ariana',
            birthDate: '21/06/2002'
        };
    }

    getExperiences(): Experience[] {
        return [
            {
                id: 1,
                title: 'Stage Ingénieur logiciel - Automatisation des Tests Fonctionnels',
                company: 'Varmeg',
                location: 'Varmeg',
                startDate: '06/2025',
                endDate: '08/2025',
                description: 'Contribution au développement d\'une solution d\'automatisation avancée des tests fonctionnels en boîte noire.',
                achievements: [
                    'Automatisation de la génération et exécution de tests fonctionnels via Gherkin et Python, avec capture des interactions UI et génération de rapports détaillés, assurant un pipeline robuste de tests de qualité.',
                    'Développement d\'un système autonome de validation capable de détecter les anomalies, régressions et écarts fonctionnels.',
                    'Conception d\'une architecture modulaire et production de rapports détaillés, assurant un pipeline robuste de tests de qualité.'
                ],
                technologies: ['Python', 'Playwright', 'Behave', 'GPT-4', 'Gherkin']
            },
            {
                id: 2,
                title: 'Stage Développeur Full Stack - Plateforme Q&A Collaborative',
                company: 'Varmeg',
                location: 'Varmeg',
                startDate: '06/2023',
                endDate: '08/2023',
                description: 'Contribution au développement d\'une plateforme collaborative de questions-réponses inspirée de StackOverflow.',
                achievements: [
                    'Conception et maintenance des fonctionnalités de création, modification, suppression et classification par tags pour la gestion des questions et des réponses.',
                    'Mise en place d\'un système de votes et de commentaires pour améliorer l\'interaction et la rapidité des résultats.'
                ],
                technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'Java (NLP)', 'PostgreSQL', 'Scrum']
            },
            {
                id: 3,
                title: 'Stage Développeur - Gestion de Produits VAS',
                company: 'Daredoo',
                location: 'Daredoo',
                startDate: '06/2022',
                endDate: '08/2022',
                description: 'Développement d\'une application de gestion des produits VAS (Value Added Services).',
                achievements: [
                    'Développement des interfaces utilisateur facilitant l\'ajout, la mise à jour et le suivi des produits (sonneries, contenus premium, alertes), tout en garantissant la cohérence des données et l\'efficacité du processus de gestion.',
                    'Conception d\'une interface d\'ajout de produits avec formulaires structurés, assurant la cohérence des données.',
                    'Mise en place d\'une interface administrateur intuitive pour la gestion et le suivi des services.'
                ],
                technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'MySQL']
            }
        ];
    }

    getProjects(): Project[] {
        return [
            {
                id: 1,
                name: 'Plateforme Intelligente de Stages - Internify',
                description: 'Développement d\'une plateforme complète de gestion de stages intégrant l\'IA pour moderniser le suivi académique et professionnel des étudiants.',
                features: [
                    'Développement d\'une application web complète incluant la gestion des agences, comptes clients, transactions, et génération de documents sécurisés.',
                    'Analyse automatique de CV, matching prédictif entre étudiants et entreprises avec détection d\'anomalies de sécurité.'
                ],
                technologies: ['Spring Boot', 'Java', 'Angular', 'TypeScript', 'MySQL', 'Python', 'Azure OpenAI', 'Machine Learning', 'Spring Security']
            },
            {
                id: 2,
                name: 'Application de Gestion Bancaire - Bankify',
                description: 'Application web bancaire complète incluant la gestion des agences, comptes clients, transactions, et génération de documents sécurisés.',
                features: [
                    'Conception d\'une application web bancaire complète incluant la gestion des agences, comptes clients, transactions, et génération de documents sécurisés.'
                ],
                technologies: ['Angular', 'TypeScript', 'Symfony', 'PHP', 'MySQL', 'Docker', 'Mailtrap']
            },
            {
                id: 3,
                name: 'Plateforme de Gestion Financière - Bankify FX',
                description: 'Application desktop bancaire et centralisant la gestion des comptes, le suivi des transactions et la génération de rapports.',
                features: [
                    'Développement d\'une application desktop bancaire centralisant la gestion des comptes, le suivi des transactions, l\'édition de documents et la génération de rapports, avec authentification sécurisée, notifications SMS/email, génération de PDF/Excel, QR codes sécurisés et interface JavaFX.'
                ],
                technologies: ['Java', 'JavaFX', 'Maven', 'MySQL', 'JPA', 'Apache PDFBox', 'Apache POI', 'ZXing (QR Codes)', 'Twilio (SMS)', 'JavaMail', 'Log4j', 'JUnit 5']
            }
        ];
    }

    getSkills(): Skill[] {
        return [
            // Frontend
            { name: 'Angular', category: 'frontend', proficiency: 90 },
            { name: 'TypeScript', category: 'frontend', proficiency: 90 },
            { name: 'React', category: 'frontend', proficiency: 70 },
            { name: 'JavaFX', category: 'frontend', proficiency: 75 },

            // Backend
            { name: 'Spring Boot', category: 'backend', proficiency: 85 },
            { name: 'Java', category: 'backend', proficiency: 85 },
            { name: 'Python', category: 'backend', proficiency: 80 },
            { name: 'PHP', category: 'backend', proficiency: 70 },
            { name: 'Symfony', category: 'backend', proficiency: 70 },

            // Database
            { name: 'MySQL', category: 'database', proficiency: 85 },
            { name: 'PostgreSQL', category: 'database', proficiency: 80 },
            { name: 'MongoDB', category: 'database', proficiency: 70 },

            // Tools
            { name: 'Docker', category: 'tools', proficiency: 75 },
            { name: 'Git', category: 'tools', proficiency: 90 },
            { name: 'Maven', category: 'tools', proficiency: 80 },
            { name: 'Azure OpenAI', category: 'tools', proficiency: 75 },

            // Testing
            { name: 'Playwright', category: 'testing', proficiency: 85 },
            { name: 'Behave', category: 'testing', proficiency: 80 },
            { name: 'Gherkin', category: 'testing', proficiency: 85 },
            { name: 'Selenium', category: 'testing', proficiency: 70 }
        ];
    }

    getEducation(): Education[] {
        return [
            {
                id: 1,
                degree: 'Diplôme d\'Ingénieur en Informatique',
                institution: 'ESPRIT',
                specialty: 'Spécialité Génie Logiciel',
                startDate: '2021',
                endDate: '2026'
            }
        ];
    }

    getCertifications(): Certification[] {
        return [
            {
                id: 1,
                name: 'AWS Academy Graduate - Cloud Foundations',
                issuer: 'Amazon Web Services (AWS)',
                date: '2024'
            },
            {
                id: 2,
                name: 'Attendance Hashgraph Developer',
                issuer: 'The Hashgraph Association',
                date: '2023'
            },
            {
                id: 3,
                name: 'CCNA: Switching, Routing, and Wireless Essentials',
                issuer: 'Cisco',
                date: '2023'
            }
        ];
    }

    getLanguages() {
        return [
            { name: 'Français', level: 'Bilingue' },
            { name: 'Anglais', level: 'Avancé' },
            { name: 'Allemand', level: 'Débutant' }
        ];
    }
}
