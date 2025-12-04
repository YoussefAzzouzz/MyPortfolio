import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule],
    template: `
    <footer>
      <div class="container">
        <div class="footer-content">
          <p>&copy; {{ currentYear }} Youssef Azzouz. Tous droits réservés.</p>
          <p class="built-with">Construit avec <span class="heart">❤️</span> en Angular</p>
        </div>
      </div>
    </footer>
  `,
    styles: [`
    footer {
      background: var(--color-bg-secondary);
      padding: var(--spacing-xl) 0;
      border-top: 1px solid rgba(139, 92, 246, 0.1);
    }
    
    .footer-content {
      text-align: center;
    }
    
    .footer-content p {
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-xs);
    }
    
    .built-with {
      font-size: var(--font-size-sm);
    }
    
    .heart {
      color: #ef4444;
      animation: pulse 1.5s ease-in-out infinite;
    }
    
    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }
  `]
})
export class FooterComponent {
    currentYear = new Date().getFullYear();
}
