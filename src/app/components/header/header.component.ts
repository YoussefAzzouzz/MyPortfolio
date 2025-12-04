import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule],
    template: `
    <header [class.scrolled]="isScrolled">
      <div class="container">
        <div class="header-content">
          <a href="#home" class="logo">
            <span class="text-gradient">YA</span>
          </a>
          
          <nav [class.active]="menuOpen">
            <a href="#home" (click)="closeMenu()">Accueil</a>
            <a href="#about" (click)="closeMenu()">À propos</a>
            <a href="#experience" (click)="closeMenu()">Expérience</a>
            <a href="#projects" (click)="closeMenu()">Projets</a>
            <a href="#skills" (click)="closeMenu()">Compétences</a>
            <a href="#contact" (click)="closeMenu()">Contact</a>
          </nav>
          
          <button class="menu-toggle" (click)="toggleMenu()" [class.active]="menuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `,
    styles: [`
    header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: var(--z-sticky);
      padding: var(--spacing-md) 0;
      transition: all var(--transition-base);
      background: transparent;
    }
    
    header.scrolled {
      background: rgba(10, 10, 15, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      padding: var(--spacing-sm) 0;
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .logo {
      font-size: var(--font-size-2xl);
      font-weight: 800;
      text-decoration: none;
    }
    
    nav {
      display: flex;
      gap: var(--spacing-lg);
    }
    
    nav a {
      color: var(--color-text-secondary);
      font-weight: 500;
      transition: color var(--transition-fast);
      position: relative;
    }
    
    nav a::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--color-accent-gradient);
      transition: width var(--transition-base);
    }
    
    nav a:hover {
      color: var(--color-text-primary);
    }
    
    nav a:hover::after {
      width: 100%;
    }
    
    .menu-toggle {
      display: none;
      flex-direction: column;
      gap: 4px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
    }
    
    .menu-toggle span {
      width: 25px;
      height: 2px;
      background: var(--color-text-primary);
      transition: all var(--transition-base);
    }
    
    .menu-toggle.active span:nth-child(1) {
      transform: rotate(45deg) translate(6px, 6px);
    }
    
    .menu-toggle.active span:nth-child(2) {
      opacity: 0;
    }
    
    .menu-toggle.active span:nth-child(3) {
      transform: rotate(-45deg) translate(6px, -6px);
    }
    
    @media (max-width: 768px) {
      .menu-toggle {
        display: flex;
      }
      
      nav {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        flex-direction: column;
        background: rgba(10, 10, 15, 0.98);
        backdrop-filter: blur(10px);
        padding: var(--spacing-lg);
        gap: var(--spacing-md);
        transform: translateY(-100%);
        opacity: 0;
        transition: all var(--transition-base);
        pointer-events: none;
      }
      
      nav.active {
        transform: translateY(0);
        opacity: 1;
        pointer-events: all;
      }
      
      nav a {
        font-size: var(--font-size-lg);
      }
    }
  `]
})
export class HeaderComponent {
    isScrolled = false;
    menuOpen = false;

    @HostListener('window:scroll')
    onWindowScroll() {
        this.isScrolled = window.scrollY > 50;
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }

    closeMenu() {
        this.menuOpen = false;
    }
}
