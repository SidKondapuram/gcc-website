<template>
  <main class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Granada Cricket Club</h1>
          <p class="hero-subtitle">A community built on the powerful values of cricket</p>
          <p class="hero-description">
            Sport, sustainability, and diversity come together at the Granada Oval, 
            creating a positive and lasting influence across Granada, Andalusia, and Spain.
          </p>
          <div class="hero-buttons">
            <RouterLink to="/get-involved" class="btn btn-primary">Join Our Team</RouterLink>
            <RouterLink to="/tours" class="btn btn-secondary">Visit the GOval</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision Statement -->
    <section class="vision-section section">
      <div class="container">
        <h2 class="section-title">Our Vision</h2>
        <div class="vision-content">
          <p class="vision-text">
            The Granada Cricket Club is more than a sporting destination; it's a community built on the powerful 
            values of cricket. We believe the game embodies fairness, integrity, teamwork, and a deep respect for 
            diversity, and our vision is to create a sustainable club that brings these values to life in Granada.
          </p>
          <p class="vision-text">
            Our ambition is to become the <strong>premier cricket club in Spain</strong> by offering an exceptional 
            experience for every player, spectator, and visitor. We are committed to fostering an inclusive environment 
            where people of all ages, genders, and backgrounds can feel a sense of belonging.
          </p>
        </div>
      </div>
    </section>

    <!-- Club Facts -->
    <section class="facts-overview section">
      <div class="container">
        <h2 class="section-title">Club Facts</h2>
        <div class="facts-grid">
          <div class="fact-card card">
            <div class="fact-icon">📅</div>
            <div class="fact-value">2020</div>
            <div class="fact-label">Founded</div>
          </div>
          <div class="fact-card card">
            <div class="fact-icon">👥</div>
            <div class="fact-value">35+</div>
            <div class="fact-label">Squad Players</div>
          </div>
          <div class="fact-card card">
            <div class="fact-icon">🏆</div>
            <div class="fact-value">LADC</div>
            <div class="fact-label">T20 & 40 Over Leagues</div>
          </div>
          <div class="fact-card card">
            <div class="fact-icon">🌍</div>
            <div class="fact-value">International</div>
            <div class="fact-label">Annual 6's Tournament</div>
          </div>
        </div>
      </div>
    </section>

    <!-- What We Offer -->
    <section class="offerings section">
      <div class="container">
        <h2 class="section-title">What We Offer</h2>
        <p class="section-subtitle">Everything you need for an exceptional cricket experience</p>
        
        <div class="offerings-grid">
          <div class="offering-card card">
            <div class="offering-icon">🏏</div>
            <h3>Competitive Cricket</h3>
            <p>Join our teams competing in the Liga Andaluza (LADC) in both T20 and 40-over formats.</p>
            <RouterLink to="/get-involved" class="offering-link">Learn More →</RouterLink>
          </div>
          
          <div class="offering-card card">
            <div class="offering-icon">🤝</div>
            <h3>Community</h3>
            <p>Be part of a welcoming community with events, social games, and volunteer opportunities.</p>
            <RouterLink to="/events" class="offering-link">Explore Events →</RouterLink>
          </div>
          
          <div class="offering-card card">
            <div class="offering-icon">🏟️</div>
            <h3>The Granada Oval</h3>
            <p>A picturesque field at the base of Sierra Nevada. Available for cricket tours and event hosting.</p>
            <RouterLink to="/tours" class="offering-link">Book the GOval →</RouterLink>
          </div>
          
          <div class="offering-card card">
            <div class="offering-icon">🎓</div>
            <h3>Training & Development</h3>
            <p>Expert coaching for men, women, and juniors. All skill levels welcome.</p>
            <RouterLink to="/get-involved" class="offering-link">Join Training →</RouterLink>
          </div>
          
          <div class="offering-card card">
            <div class="offering-icon">🤝</div>
            <h3>Partnerships</h3>
            <p>Work with us as a sponsor or partner to support cricket in Spain.</p>
            <RouterLink to="/about" class="offering-link">Become a Partner →</RouterLink>
          </div>
          
          <div class="offering-card card">
            <div class="offering-icon">🛍️</div>
            <h3>Membership & Merchandise</h3>
            <p>Join as a player or community member. Show your support with GCC gear.</p>
            <RouterLink to="/shop" class="offering-link">Join Now →</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest Results -->
    <section class="recent-results section">
      <div class="container">
        <h2 class="section-title">Latest Results</h2>
        <p class="section-subtitle">Recent matches from the Liga Andaluza</p>
        
        <div class="results-grid">
          <div v-for="match in recentMatches" :key="match.id" class="result-card card">
            <div class="result-header">
              <span class="match-type">{{ match.type }}</span>
              <span class="match-date">{{ match.date }}</span>
            </div>
            <div class="result-teams">
              <div class="team">
                <span class="team-name" :class="{ winner: match.result === 'won' }">GCC</span>
                <span class="team-score">{{ match.gccScore }}</span>
              </div>
              <div class="vs">vs</div>
              <div class="team">
                <span class="team-name" :class="{ winner: match.result === 'lost' }">{{ match.opponent }}</span>
                <span class="team-score">{{ match.opponentScore }}</span>
              </div>
            </div>
            <div class="result-status" :class="match.result">
              {{ match.result === 'won' ? '✅ Victory' : match.result === 'lost' ? '❌ Defeat' : '🤝 Draw' }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Upcoming Events -->
    <section class="upcoming-events section">
      <div class="container">
        <h2 class="section-title">Upcoming Events</h2>
        <p class="section-subtitle">Join us for matches, training, and community events</p>
        
        <div class="events-grid">
          <div v-for="event in upcomingEvents" :key="event.id" class="event-card card">
            <div class="event-date">
              <div class="event-day">{{ event.day }}</div>
              <div class="event-month">{{ event.month }}</div>
            </div>
            <div class="event-details">
              <h3>{{ event.title }}</h3>
              <p class="event-info">📍 {{ event.location }}</p>
              <p class="event-info">🕐 {{ event.time }}</p>
              <p class="event-description">{{ event.description }}</p>
            </div>
          </div>
        </div>
        
        <div class="cta-center">
          <RouterLink to="/events" class="btn btn-primary">View All Events</RouterLink>
        </div>
      </div>
    </section>

    <!-- Sign Up Section -->
    <section class="signup-section section">
      <div class="container">
        <div class="signup-content">
          <h2>Stay Connected</h2>
          <p>Sign up for our newsletter to receive the latest news, match updates, and event information.</p>
          <div class="signup-form">
            <input type="email" placeholder="Enter your email" class="email-input">
            <button class="btn btn-primary">Subscribe</button>
          </div>
          <div class="social-follow">
            <p>Or follow us on social media:</p>
            <div class="social-links">
              <a href="https://facebook.com/GranadaCricketClub" target="_blank" class="social-btn">📘 Facebook</a>
              <a href="#" class="social-btn">🐦 Twitter</a>
              <a href="#" class="social-btn">📷 Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Enquire Section -->
    <section class="enquire-section section">
      <div class="container">
        <div class="enquire-grid">
          <div class="enquire-card card">
            <div class="enquire-icon">🏟️</div>
            <h3>Hire the Granada Oval</h3>
            <p>Looking for the perfect venue for your sporting event or community gathering? Our oval is available for hire.</p>
            <RouterLink to="/tours" class="btn btn-secondary">Enquire Now</RouterLink>
          </div>
          
          <div class="enquire-card card">
            <div class="enquire-icon">✈️</div>
            <h3>Organise a Cricket Tour</h3>
            <p>Bring your team to Granada for an unforgettable cricket tour with matches at the stunning GOval.</p>
            <RouterLink to="/tours" class="btn btn-secondary">Plan Your Tour</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Partners Section -->
    <section class="partners-section section">
      <div class="container">
        <h2 class="section-title">Our Partners</h2>
        <p class="section-subtitle">Thank you to our sponsors and partners who make this possible</p>
        
        <div class="partners-grid">
          <div class="partner-logo">
            <a href="https://cricketespana.com" target="_blank">
              <div class="partner-placeholder">Cricket España</div>
            </a>
          </div>
          <div class="partner-logo">
            <div class="partner-placeholder">Vegas Multisport</div>
          </div>
          <div class="partner-logo">
            <div class="partner-placeholder">Your Logo Here</div>
          </div>
        </div>
        
        <div class="partner-cta">
          <p>Interested in partnering with GCC?</p>
          <RouterLink to="/contact" class="btn btn-outline">Contact Us</RouterLink>
        </div>
      </div>
    </section>

    <!-- Quick Contact -->
    <section class="quick-contact section">
      <div class="container">
        <div class="contact-content">
          <h2>Get In Touch</h2>
          <p>Have questions? Want to get involved? We'd love to hear from you.</p>
          <div class="contact-info">
            <div class="contact-item">
              <span class="contact-icon">📍</span>
              <span>Km 5, Ctra, 18102 Purchil, Granada</span>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📞</span>
              <span>Andy Applin: 645 639 172</span>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📧</span>
              <span>Via our Facebook page</span>
            </div>
          </div>
          <RouterLink to="/contact" class="btn btn-primary">Contact Us</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const recentMatches = ref([])

// Parse CSV and load match data
onMounted(async () => {
  try {
    const response = await fetch('/src/scores/LIGA ANDALUZA Granada CC - Cricket España.csv')
    const csvText = await response.text()
    
    // Parse CSV
    const lines = csvText.split('\n').filter(line => line.trim())
    const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim())
    
    // Process each match (skip header, take first 3 matches)
    const matches = []
    for (let i = 1; i <= Math.min(3, lines.length - 1); i++) {
      const line = lines[i]
      // Parse CSV line handling quoted fields
      const values = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g).map(v => v.replace(/"/g, '').trim())
      
      const matchType = values[1]
      const date = new Date(values[2]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      const teamOne = values[3]
      const teamTwo = values[4]
      const result = values[5]
      const scoreSummary = values[6]
      
      // Extract scores from summary
      const scorePattern = /([^:]+):\s*(\d+\/\d+)/g
      const scores = [...scoreSummary.matchAll(scorePattern)]
      
      let gccScore = ''
      let opponentScore = ''
      let opponent = ''
      let matchResult = ''
      
      if (teamOne === 'Granada CC') {
        opponent = teamTwo
        gccScore = scores[0] ? scores[0][2] : ''
        opponentScore = scores[1] ? scores[1][2] : ''
        matchResult = result.includes('Granada CC won') ? 'won' : 'lost'
      } else {
        opponent = teamOne
        gccScore = scores[1] ? scores[1][2] : ''
        opponentScore = scores[0] ? scores[0][2] : ''
        matchResult = result.includes('Granada CC won') ? 'won' : 'lost'
      }
      
      matches.push({
        id: i,
        type: matchType,
        date: date,
        gccScore: gccScore,
        opponent: opponent,
        opponentScore: opponentScore,
        result: matchResult
      })
    }
    
    recentMatches.value = matches
  } catch (error) {
    console.error('Error loading match data:', error)
    // Fallback to default data if CSV fails to load
    recentMatches.value = [
      {
        id: 1,
        type: 'League',
        date: 'Feb 23, 2025',
        gccScore: '219/10',
        opponent: 'Malaga Tech',
        opponentScore: '84/10',
        result: 'won'
      }
    ]
  }
})

const upcomingEvents = ref([
  {
    id: 1,
    day: '25',
    month: 'Oct',
    title: 'LADC T20 Match',
    location: 'Granada Oval',
    time: '3:00 PM',
    description: 'GCC vs Costa del Sol Cricket Club'
  },
  {
    id: 2,
    day: '02',
    month: 'Nov',
    title: 'Junior Training Session',
    location: 'Granada Oval',
    time: '10:00 AM',
    description: 'Free session for young cricketers'
  },
  {
    id: 3,
    day: '15',
    month: 'Nov',
    title: 'Annual International 6s Tournament',
    location: 'Granada Oval',
    time: 'All Day',
    description: 'Teams from across Europe compete'
  }
])
</script>

<style scoped>
/* Hero Section */
.hero {
  background: url('../assets/Team.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: white;
  padding: 180px 0 160px;
  min-height: 700px;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 0;
}

.hero .container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-content {
  z-index: 1;
  max-width: 800px;
  text-align: center;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 24px;
  line-height: 1.1;
}

.hero-subtitle {
  font-size: 1.75rem;
  margin-bottom: 16px;
  opacity: 0.95;
  font-weight: 600;
}

.hero-description {
  font-size: 1.125rem;
  margin-bottom: 32px;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.hero-image {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.hero-players-image {
  max-width: 100%;
  height: auto;
  max-height: 500px;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
}

.hero-badge {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 12px 24px;
  border-radius: 30px;
  font-size: 1.125rem;
  font-weight: 600;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Vision Section */
.vision-section {
  background: white;
}

.vision-content {
  max-width: 900px;
  margin: 0 auto;
}

.vision-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 24px;
  text-align: center;
}

/* Facts Section */
.facts-overview {
  background: var(--bg-gray);
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.fact-card {
  text-align: center;
  padding: 40px 24px;
  transition: all 0.3s ease;
  min-width: 0;
  container-type: inline-size;
}

.fact-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.fact-icon {
  font-size: 3.5rem;
  margin-bottom: 16px;
}

.fact-value {
  /* Shrinks with the card so long values like "International" always fit */
  font-size: clamp(1rem, 13cqi, 2.5rem);
  white-space: nowrap;
  font-weight: 800;
  color: var(--primary-color);
  margin-bottom: 8px;
}

.fact-label {
  font-size: 1rem;
  color: var(--text-light);
  font-weight: 500;
}

/* Offerings Section */
.offerings {
  background: white;
}

.offerings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.offering-card {
  padding: 32px;
  text-align: center;
}

.offering-icon {
  font-size: 4rem;
  margin-bottom: 20px;
}

.offering-card h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.offering-card p {
  color: var(--text-light);
  line-height: 1.6;
  margin-bottom: 20px;
}

.offering-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.offering-link:hover {
  color: var(--secondary-color);
  text-decoration: underline;
}

/* Results Section */
.recent-results {
  background: var(--bg-gray);
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.result-card {
  padding: 24px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--border-color);
}

.match-type {
  background: var(--primary-color);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.match-date {
  color: var(--text-light);
  font-size: 0.875rem;
}

.result-teams {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.team {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.team-name {
  font-weight: 600;
  color: var(--text-dark);
}

.team-name.winner {
  color: var(--secondary-color);
}

.team-score {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

.vs {
  font-weight: 600;
  color: var(--text-light);
  padding: 0 16px;
}

.result-status {
  text-align: center;
  padding: 12px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
}

.result-status.won {
  background: rgba(52, 168, 83, 0.1);
  color: var(--secondary-color);
}

.result-status.lost {
  background: rgba(234, 67, 53, 0.1);
  color: #ea4335;
}

/* Upcoming Events */
.upcoming-events {
  background: white;
}

.events-grid {
  display: grid;
  gap: 24px;
  max-width: 900px;
  margin: 32px auto 40px;
}

.event-card {
  display: flex;
  gap: 24px;
  padding: 24px;
}

.event-date {
  background: var(--primary-color);
  color: white;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
  min-width: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.event-day {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
}

.event-month {
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-top: 4px;
}

.event-details h3 {
  font-size: 1.25rem;
  margin-bottom: 8px;
  color: var(--text-dark);
}

.event-info {
  color: var(--text-light);
  font-size: 0.875rem;
  margin-bottom: 4px;
}

.event-description {
  color: var(--text-dark);
  margin-top: 8px;
  font-weight: 500;
}

.cta-center {
  text-align: center;
  margin-top: 32px;
}

/* Sign Up Section */
.signup-section {
  background: linear-gradient(135deg, var(--cricket-green) 0%, #1a4010 100%);
  color: white;
}

.signup-content {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.signup-content h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.signup-content p {
  font-size: 1.125rem;
  margin-bottom: 32px;
  opacity: 0.9;
}

.signup-form {
  display: flex;
  gap: 12px;
  max-width: 500px;
  margin: 0 auto 40px;
}

.email-input {
  flex: 1;
  padding: 14px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
}

.social-follow p {
  margin-bottom: 16px;
  font-size: 1rem;
}

.social-links {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.social-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.social-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

/* Enquire Section */
.enquire-section {
  background: white;
}

.enquire-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  margin-top: 32px;
}

.enquire-card {
  text-align: center;
  padding: 48px 32px;
}

.enquire-icon {
  font-size: 4rem;
  margin-bottom: 24px;
}

.enquire-card h3 {
  font-size: 1.75rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.enquire-card p {
  color: var(--text-light);
  line-height: 1.6;
  margin-bottom: 24px;
}

/* Partners Section */
.partners-section {
  background: var(--bg-gray);
}

.partners-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
  margin-top: 40px;
}

.partner-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.partner-logo:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.partner-placeholder {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-light);
  text-align: center;
}

.partner-logo a {
  text-decoration: none;
  color: var(--primary-color);
}

.partner-cta {
  text-align: center;
  margin-top: 48px;
}

.partner-cta p {
  font-size: 1.125rem;
  color: var(--text-light);
  margin-bottom: 16px;
}

.btn-outline {
  padding: 12px 32px;
  background: transparent;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  display: inline-block;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background: var(--primary-color);
  color: white;
}

/* Quick Contact Section */
.quick-contact {
  background: white;
}

.contact-content {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.contact-content h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.contact-content p {
  font-size: 1.125rem;
  color: var(--text-light);
  margin-bottom: 32px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px;
}

.contact-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 1rem;
  color: var(--text-dark);
}

.contact-icon {
  font-size: 1.5rem;
}

/* Responsive Design */
@media (max-width: 968px) {
  .hero-title {
    font-size: 3rem;
  }

  .hero-subtitle {
    font-size: 1.5rem;
  }

  .offerings-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.25rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-buttons .btn {
    width: 100%;
    text-align: center;
  }

  .facts-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .offerings-grid {
    grid-template-columns: 1fr;
  }

  .results-grid {
    grid-template-columns: 1fr;
  }

  .event-card {
    flex-direction: column;
  }

  .event-date {
    width: 100%;
  }

  .signup-form {
    flex-direction: column;
  }

  .enquire-grid {
    grid-template-columns: 1fr;
  }
}

/* Mobile refinements */
@media (max-width: 768px) {
  .hero {
    padding: 96px 0 72px;
    min-height: calc(100svh - 84px);
    display: flex;
    align-items: center;
  }

  .facts-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .fact-card {
    padding: 24px 8px;
  }

  .fact-icon {
    font-size: 2.25rem;
    margin-bottom: 8px;
  }

  .fact-label {
    font-size: 0.875rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2.125rem;
  }

  .hero-subtitle {
    font-size: 1.125rem;
  }
}
</style>
