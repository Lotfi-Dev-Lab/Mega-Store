import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-50 to-white py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <!-- Hero Content -->
          <div class="space-y-6">
            <h1
              class="text-5xl md:text-6xl font-bold text-gray-900 leading-tight"
            >
              Discover Your
              <span class="text-primary-600">Perfect Products</span>
            </h1>
            <p class="text-xl text-gray-600">
              Welcome to Mega Store - where quality meets affordability. Shop
              thousands of premium products curated just for you.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                (click)="scrollToSection('best-sellers')"
                class="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                🛒 Shop Now
              </button>
              <button
                (click)="scrollToSection('testimonials')"
                class="border-2 border-primary-600 text-primary-600 hover:bg-primary-50 font-bold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                Learn More
              </button>
            </div>
          </div>

          <!-- Hero Image -->
          <div class="hidden md:flex items-center justify-center">
            <div
              class="w-full h-96 rounded-2xl flex items-center justify-center overflow-hidden"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F8a2398991c974d1fb669962d2766990c%2Fbb215848afe44b32a48a4c5037d29a2a?format=webp&width=800"
                alt="Tech products showcase"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Badges Section -->
    <section class="bg-white py-12 border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-4xl mb-2">✅</div>
            <p class="font-semibold text-gray-900">100% Authentic</p>
            <p class="text-sm text-gray-600">Verified genuine products</p>
          </div>
          <div class="text-center">
            <div class="text-4xl mb-2">🚚</div>
            <p class="font-semibold text-gray-900">Fast Shipping</p>
            <p class="text-sm text-gray-600">Delivered within 2-3 days</p>
          </div>
          <div class="text-center">
            <div class="text-4xl mb-2">🔒</div>
            <p class="font-semibold text-gray-900">Secure Payment</p>
            <p class="text-sm text-gray-600">Protected transactions</p>
          </div>
          <div class="text-center">
            <div class="text-4xl mb-2">💚</div>
            <p class="font-semibold text-gray-900">Customer Care</p>
            <p class="text-sm text-gray-600">24/7 support available</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Best Sellers Section -->
    <section id="best-sellers" class="bg-gray-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Our Best Sellers
          </h2>
          <p class="text-xl text-gray-600">
            Handpicked favorites loved by thousands of customers
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Product Card 1 -->
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src="https://images.pexels.com/photos/18311088/pexels-photo-18311088.jpeg"
              alt="Premium Gadget - Tech Setup"
              class="w-full h-48 object-cover"
            />
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 mb-2">
                Premium Gadget
              </h3>
              <p class="text-gray-600 text-sm mb-4">
                Experience cutting-edge technology at your fingertips
              </p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">$79.99</span>
                <div class="text-yellow-400">★★★★★</div>
              </div>
              <button
                class="w-full mt-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          <!-- Product Card 2 -->
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src="https://images.pexels.com/photos/18311089/pexels-photo-18311089.jpeg"
              alt="Smart Device - Minimalist Tech Setup"
              class="w-full h-48 object-cover"
            />
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 mb-2">Smart Device</h3>
              <p class="text-gray-600 text-sm mb-4">
                Perfect for modern living and daily convenience
              </p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">$129.99</span>
                <div class="text-yellow-400">★★★★★</div>
              </div>
              <button
                class="w-full mt-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          <!-- Product Card 3 -->
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src="https://images.pexels.com/photos/2657667/pexels-photo-2657667.jpeg"
              alt="Essential Accessory - Tech Gadgets"
              class="w-full h-48 object-cover"
            />
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 mb-2">
                Essential Accessory
              </h3>
              <p class="text-gray-600 text-sm mb-4">
                Stylish and functional for everyday use
              </p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">$49.99</span>
                <div class="text-yellow-400">★★★★★</div>
              </div>
              <button
                class="w-full mt-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          <!-- Product Card 4 -->
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src="https://images.pexels.com/photos/6858618/pexels-photo-6858618.jpeg"
              alt="Premium Collection - Tech Devices"
              class="w-full h-48 object-cover"
            />
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 mb-2">
                Premium Collection
              </h3>
              <p class="text-gray-600 text-sm mb-4">
                Exclusive items with exceptional quality
              </p>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-primary-600">$199.99</span>
                <div class="text-yellow-400">★★★★★</div>
              </div>
              <button
                class="w-full mt-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        <div class="text-center mt-12">
          <button
            class="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="bg-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p class="text-xl text-gray-600">
            Join thousands of satisfied customers worldwide
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Testimonial 1 -->
          <div class="bg-gray-50 rounded-lg p-8 border-l-4 border-accent-500">
            <div class="flex items-center mb-4">
              <div class="text-yellow-400 text-xl">★★★★★</div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "Mega Store has completely changed my shopping experience. The
              quality is outstanding and the prices are unbeatable!"
            </p>
            <div class="flex items-center">
              <div
                class="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center text-primary-700 font-bold mr-4"
              >
                JD
              </div>
              <div>
                <p class="font-bold text-gray-900">John Davis</p>
                <p class="text-sm text-gray-600">Verified Buyer</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div class="bg-gray-50 rounded-lg p-8 border-l-4 border-accent-500">
            <div class="flex items-center mb-4">
              <div class="text-yellow-400 text-xl">★★★★★</div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "Fast shipping, excellent customer service, and authentic
              products. Definitely my go-to store now!"
            </p>
            <div class="flex items-center">
              <div
                class="w-12 h-12 bg-accent-200 rounded-full flex items-center justify-center text-accent-700 font-bold mr-4"
              >
                SM
              </div>
              <div>
                <p class="font-bold text-gray-900">Sarah Miller</p>
                <p class="text-sm text-gray-600">Verified Buyer</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div class="bg-gray-50 rounded-lg p-8 border-l-4 border-accent-500">
            <div class="flex items-center mb-4">
              <div class="text-yellow-400 text-xl">★★★★★</div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "The selection is amazing and everything arrived in perfect
              condition. Highly recommended!"
            </p>
            <div class="flex items-center">
              <div
                class="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center text-primary-700 font-bold mr-4"
              >
                RP
              </div>
              <div>
                <p class="font-bold text-gray-900">Robert Park</p>
                <p class="text-sm text-gray-600">Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section id="faq" class="bg-gray-50 py-20">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p class="text-xl text-gray-600">Find answers to common questions</p>
        </div>

        <div class="space-y-4">
          <!-- FAQ Item 1 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              (click)="toggleFaq(0)"
              class="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition flex justify-between items-center"
            >
              <span>How long does shipping take?</span>
              <svg
                class="w-6 h-6 text-accent-500 transform transition-transform"
                [ngClass]="{ 'rotate-180': openFaqIndex() === 0 }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div
              [ngClass]="{ hidden: openFaqIndex() !== 0 }"
              class="px-6 py-4 bg-gray-50 text-gray-700"
            >
              <p>
                We offer fast shipping with delivery typically within 2-3
                business days for most orders. Express shipping options are also
                available for urgent purchases.
              </p>
            </div>
          </div>

          <!-- FAQ Item 2 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              (click)="toggleFaq(1)"
              class="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition flex justify-between items-center"
            >
              <span>What is your return policy?</span>
              <svg
                class="w-6 h-6 text-accent-500 transform transition-transform"
                [ngClass]="{ 'rotate-180': openFaqIndex() === 1 }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div
              [ngClass]="{ hidden: openFaqIndex() !== 1 }"
              class="px-6 py-4 bg-gray-50 text-gray-700"
            >
              <p>
                We offer a 30-day money-back guarantee on all products. If
                you're not satisfied, simply contact our customer service team
                for a hassle-free return or refund.
              </p>
            </div>
          </div>

          <!-- FAQ Item 3 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              (click)="toggleFaq(2)"
              class="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition flex justify-between items-center"
            >
              <span>Are all products authentic?</span>
              <svg
                class="w-6 h-6 text-accent-500 transform transition-transform"
                [ngClass]="{ 'rotate-180': openFaqIndex() === 2 }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div
              [ngClass]="{ hidden: openFaqIndex() !== 2 }"
              class="px-6 py-4 bg-gray-50 text-gray-700"
            >
              <p>
                Yes! We guarantee 100% authentic products. All items are sourced
                directly from authorized distributors and verified for quality
                before shipping.
              </p>
            </div>
          </div>

          <!-- FAQ Item 4 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              (click)="toggleFaq(3)"
              class="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition flex justify-between items-center"
            >
              <span>Do you offer customer support?</span>
              <svg
                class="w-6 h-6 text-accent-500 transform transition-transform"
                [ngClass]="{ 'rotate-180': openFaqIndex() === 3 }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div
              [ngClass]="{ hidden: openFaqIndex() !== 3 }"
              class="px-6 py-4 bg-gray-50 text-gray-700"
            >
              <p>
                Absolutely! Our customer support team is available 24/7 via
                email, chat, and phone. We're here to help with any questions or
                concerns.
              </p>
            </div>
          </div>

          <!-- FAQ Item 5 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              (click)="toggleFaq(4)"
              class="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition flex justify-between items-center"
            >
              <span>What payment methods do you accept?</span>
              <svg
                class="w-6 h-6 text-accent-500 transform transition-transform"
                [ngClass]="{ 'rotate-180': openFaqIndex() === 4 }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div
              [ngClass]="{ hidden: openFaqIndex() !== 4 }"
              class="px-6 py-4 bg-gray-50 text-gray-700"
            >
              <p>
                We accept all major payment methods including credit cards,
                debit cards, PayPal, and digital wallets. All transactions are
                encrypted for your security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-700 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Start Shopping?
        </h2>
        <p class="text-lg text-primary-100 mb-8">
          Explore thousands of products and find everything you need
        </p>
        <button
          (click)="scrollToSection('best-sellers')"
          class="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
        >
          Browse Products
        </button>
      </div>
    </section>
  `,
})
export class HomeComponent {
  openFaqIndex = signal<number | null>(null);

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }

  scrollToSection(sectionId: string): void {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  }
}
