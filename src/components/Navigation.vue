<template>
  <nav class="navbar">
    <div class="container nav-container">
      <div class="logo">
        <RouterLink to="/">
          <img src="../assets/GCC-LOGO-2023-p-500.png" alt="Granada Cricket Club Logo" class="logo-image">
          <span class="logo-text">Granada Cricket Club</span>
        </RouterLink>
      </div>
      
      <button
        class="mobile-toggle"
        type="button"
        @click="toggleMobileMenu"
        :class="{ active: mobileMenuOpen }"
        :aria-expanded="mobileMenuOpen"
        aria-controls="primary-nav"
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul id="primary-nav" class="nav-links" :class="{ active: mobileMenuOpen }">
        <li><RouterLink to="/" @click="closeMobileMenu">Home</RouterLink></li>
        <li><RouterLink to="/about" @click="closeMobileMenu">About</RouterLink></li>
        <li><RouterLink to="/get-involved" @click="closeMobileMenu">Get Involved</RouterLink></li>
        <li><RouterLink to="/events" @click="closeMobileMenu">Events & Community</RouterLink></li>
        <li><RouterLink to="/tours" @click="closeMobileMenu">Organise Tours</RouterLink></li>
        <li><RouterLink to="/shop" @click="closeMobileMenu">Shop</RouterLink></li>
        <li><RouterLink to="/contact" @click="closeMobileMenu">Contact</RouterLink></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const mobileMenuOpen = ref(false)

const onKeydown = (e) => {
  if (e.key === 'Escape') mobileMenuOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 3px solid var(--primary-color);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
}

.logo a {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 700;
  font-size: 1.5rem;
}

.logo-image {
  height: 65px;
  width: auto;
  transition: transform 0.3s ease;
}

.logo a:hover .logo-image {
  transform: scale(1.05);
}

.logo-text {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}

.mobile-toggle span {
  width: 25px;
  height: 3px;
  background: var(--text-dark);
  transition: all 0.3s ease;
  border-radius: 3px;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 32px;
  margin: 0;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-light);
  font-weight: 500;
  font-size: 1rem;
  transition: color 0.3s ease;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width 0.3s ease;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: var(--primary-color);
}

.nav-links a.router-link-active::after {
  width: 100%;
}

@media (max-width: 768px) {
  .logo-image {
    height: 50px;
  }

  .logo a {
    font-size: 1.125rem;
  }

  .mobile-toggle {
    display: flex;
  }

  .mobile-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(8px, 8px);
  }

  .mobile-toggle.active span:nth-child(2) {
    opacity: 0;
  }

  .mobile-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -7px);
  }

  .nav-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 20px;
    gap: 16px;
    box-shadow: var(--shadow-md);
    transform: translateY(-100%);
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s ease;
  }

  .nav-links.active {
    transform: translateY(0);
    opacity: 1;
    pointer-events: all;
  }
}

/* Mobile refinements */
@media (max-width: 768px) {
  .nav-container {
    padding: 10px 16px;
  }

  .mobile-toggle {
    min-width: 44px;
    min-height: 44px;
    align-items: center;
    justify-content: center;
  }

  .mobile-toggle.active span:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }

  .mobile-toggle.active span:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }

  .nav-links {
    padding: 8px 16px 16px;
    gap: 0;
    max-height: calc(100svh - 80px);
    overflow-y: auto;
    visibility: hidden;
    transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s;
  }

  .nav-links.active {
    visibility: visible;
  }

  .nav-links li {
    border-bottom: 1px solid var(--border-color);
  }

  .nav-links li:last-child {
    border-bottom: none;
  }

  .nav-links a {
    display: block;
    padding: 14px 4px;
    font-size: 1.0625rem;
  }

  .nav-links a::after {
    display: none;
  }

  .nav-links a.router-link-active {
    font-weight: 600;
  }
}

@media (max-width: 400px) {
  .logo a {
    gap: 8px;
    font-size: 1rem;
  }

  .logo-image {
    height: 44px;
  }
}
</style>

