import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <a routerLink="/" class="text-2xl font-bold text-primary-600">
              🛍️ Mega Store
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <a
              routerLink="/"
              class="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Home
            </a>
            <a
              href="#best-sellers"
              class="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Best Sellers
            </a>
            <a
              href="#testimonials"
              class="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              class="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              FAQ
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <div class="md:hidden">
            <button
              (click)="toggleMobileMenu()"
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
              [attr.aria-expanded]="mobileMenuOpen()"
            >
              <svg
                class="h-6 w-6"
                [ngClass]="{ hidden: mobileMenuOpen() }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                class="h-6 w-6"
                [ngClass]="{ hidden: !mobileMenuOpen() }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div class="md:hidden" [ngClass]="{ hidden: !mobileMenuOpen() }">
          <div class="px-2 pt-2 pb-3 space-y-1">
            <a
              routerLink="/"
              (click)="closeMobileMenu()"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
            >
              Home
            </a>
            <a
              href="#best-sellers"
              (click)="closeMobileMenu()"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
            >
              Best Sellers
            </a>
            <a
              href="#testimonials"
              (click)="closeMobileMenu()"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              (click)="closeMobileMenu()"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
            >
              FAQ
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((value) => !value);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
