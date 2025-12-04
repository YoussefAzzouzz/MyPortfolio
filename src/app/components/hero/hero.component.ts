import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="home" class="hero">
      <div class="hero-background"></div>
      <div class="container">
        <div class="hero-content fade-in">
          <p class="greeting">Bonjour, je suis</p>
          <h1 class="name">
            <span class="text-gradient">Youssef Azzouz</span>
          </h1>
          <h2 class="title">Étudiant Ingénieur en Informatique</h2>
          <p class="description">
            Passionné par le développement web full-stack, l'automatisation et l'IA.
            Je recherche un stage PFE de 6 mois à partir de janvier 2026 pour contribuer
            à des projets innovants et renforcer mes compétences techniques.
          </p>
          <div class="cta-buttons">
            <a href="#contact" class="btn btn-primary">Me Contacter</a>
            <a href="#projects" class="btn btn-outline">Voir mes Projets</a>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <div class="mouse">
          <div class="wheel"></div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding-top: 80px;
    }
    
    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                  radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%);
      animation: pulse 8s ease-in-out infinite;
    }
    
    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .greeting {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-sm);
    }
    
    .name {
      font-size: var(--font-size-5xl);
      font-weight: 800;
      margin-bottom: var(--spacing-sm);
      line-height: 1.1;
    }
    
    .title {
      font-size: var(--font-size-2xl);
      color: var(--color-text-secondary);
      font-weight: 600;
      margin-bottom: var(--spacing-lg);
    }
    
    .description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: 1.8;
      margin-bottom: var(--spacing-xl);
      max-width: 700px;
      margin-left: auto;
      margin-right: auto;
    }
    
    .cta-buttons {
      display: flex;
      gap: var(--spacing-md);
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .scroll-indicator {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      animation: bounce 2s infinite;
    }
    
    .mouse {
      width: 26px;
      height: 40px;
      border: 2px solid var(--color-accent-primary);
      border-radius: 15px;
      position: relative;
    }
    
    .wheel {
      width: 4px;
      height: 8px;
      background: var(--color-accent-primary);
      border-radius: 2px;
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      animation: scroll 1.5s infinite;
    }
    
    @keyframes bounce {
      0%, 100% {
        transform: translateX(-50%) translateY(0);
      }
      50% {
        transform: translateX(-50%) translateY(-10px);
      }
    }
    
    @keyframes scroll {
      0% {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      100% {
        opacity: 0;
        transform: translateX(-50%) translateY(12px);
      }
    }
    
    @media (max-width: 768px) {
      .hero {
        padding-top: 60px;
      }
      
      .name {
        font-size: var(--font-size-4xl);
      }
      
      .title {
        font-size: var(--font-size-xl);
      }
      
      .description {
        font-size: var(--font-size-base);
      }
      
      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }
      
      .btn {
        width: 100%;
        max-width: 300px;
      }
    }
  `]
})
export class HeroComponent { }
