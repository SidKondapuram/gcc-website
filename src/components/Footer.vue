<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <img src="../assets/GCC-LOGO-2023-p-500.png" alt="Granada Cricket Club Logo" class="footer-logo-image">
          </div>
          <h3>Granada Cricket Club</h3>
          <p>A community built on the powerful values of cricket.</p>
          <p style="margin-top: 8px; font-size: 0.875rem;">Sport, sustainability, and diversity in Granada.</p>
        </div>
        
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><RouterLink to="/">Home</RouterLink></li>
            <li><RouterLink to="/about">About</RouterLink></li>
            <li><RouterLink to="/get-involved">Get Involved</RouterLink></li>
            <li><RouterLink to="/events">Events & Community</RouterLink></li>
            <li><RouterLink to="/tours">Organise Tours</RouterLink></li>
            <li><RouterLink to="/shop">Shop</RouterLink></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Contact</h4>
          <p>Km 5, Ctra, 18102 Purchil, Granada</p>
          <p>Andy Applin: 645 639 172</p>
        </div>
        
        <div class="footer-section">
          <h4>Follow Us</h4>
          <div class="social-links">
            <a href="https://facebook.com/GranadaCricketClub" target="_blank" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
          </div>
          <p style="margin-top: 16px; font-size: 0.875rem;">
            <a href="https://cricketespana.com" target="_blank" style="color: rgba(255, 255, 255, 0.8); text-decoration: underline;">Cricket España</a>
          </p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Granada Cricket Club. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, var(--cricket-green) 0%, #1a4010 100%);
  color: white;
  margin-top: auto;
  padding: 48px 0 24px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
}

.footer-logo {
  margin-bottom: 16px;
}

.footer-logo-image {
  height: 80px;
  width: auto;
}

.footer-section h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
}

.footer-section h4 {
  font-size: 1.125rem;
  margin-bottom: 16px;
  color: var(--accent-color);
}

.footer-section p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 8px;
}

.footer-section ul li a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-section ul li a:hover {
  color: var(--accent-color);
}

.social-links {
  display: flex;
  gap: 16px;
  font-size: 1.5rem;
}

.social-links a {
  transition: transform 0.3s ease;
}

.social-links a:hover {
  transform: scale(1.2);
}

.footer-bottom {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.footer-bottom p {
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>

