<template>
  <main class="events-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1>Events & Community</h1>
        <p>Join our vibrant community where cricket brings people together</p>
      </div>
    </section>

    <!-- Community Intro -->
    <section class="section community-intro-section">
      <div class="container">
        <div class="community-intro-content">
          <h2 class="section-title">Join Our Community</h2>
          <div class="intro-text">
            <p>
              At the Granada Cricket Club, we believe cricket is more than just a game—it's a way 
              to bring people together. We are a diverse and welcoming community where everyone, 
              regardless of skill level, background, or age, is invited to be part of the family.
            </p>
            <p>
              The Granada Oval is more than a field; it's a place where friendships are made, 
              skills are honed, and memories are created. All are welcome here!
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Annual Events -->
    <section class="section annual-events-section">
      <div class="container">
        <h2 class="section-title">Annual Events</h2>
        <p class="section-subtitle">
          We love to celebrate our community both on and off the pitch. Our annual events are 
          the highlight of the social calendar.
        </p>

        <div class="events-grid">
          <!-- Big Day Out -->
          <div class="event-feature-card card">
            <div class="event-badge">Flagship Event</div>
            <div class="event-header">
              <div class="event-icon">🎉</div>
              <h3>The Big Day Out</h3>
            </div>
            <p class="event-description">
              Our flagship event features a full day of cricket, food, and fun for the whole family. 
              It's a great opportunity to watch a few matches, meet the teams, and soak in the 
              festive atmosphere at the Granada Oval.
            </p>
            <div class="event-highlights">
              <h4>What to Expect:</h4>
              <ul>
                <li>🏏 Full day of cricket matches</li>
                <li>🍔 Food and refreshments</li>
                <li>👨‍👩‍👧‍👦 Family-friendly activities</li>
                <li>🏆 Player and volunteer recognition ceremony</li>
                <li>🎊 Celebration of achievements throughout the season</li>
                <li>🎵 Music and entertainment</li>
              </ul>
            </div>
            <p class="event-note">
              At this event, we celebrate the achievements of our players and volunteers with 
              an afternoon dedicated to recognizing the hard work and sportsmanship displayed 
              throughout the season.
            </p>
          </div>

          <!-- Christmas Party -->
          <div class="event-feature-card card">
            <div class="event-badge">Social Event</div>
            <div class="event-header">
              <div class="event-icon">🎄</div>
              <h3>Christmas Party</h3>
            </div>
            <p class="event-description">
              This popular social event helps bring together the GCC community and at the same 
              time, support the club's growth, from maintaining the grounds to purchasing new equipment.
            </p>
            <div class="event-highlights">
              <h4>What to Expect:</h4>
              <ul>
                <li>🎉 Festive celebration</li>
                <li>🍽️ Dinner and drinks</li>
                <li>🎁 Secret Santa and prizes</li>
                <li>💰 Silent auction fundraising</li>
                <li>🤝 Community bonding</li>
                <li>🎤 Awards and speeches</li>
              </ul>
            </div>
            <p class="event-note">
              It's a fun evening that also supports the club through our fundraising activities. 
              Your participation helps us continue to grow and improve our facilities.
            </p>
          </div>

          <!-- International 6's -->
          <div class="event-feature-card card">
            <div class="event-badge">International Tournament</div>
            <div class="event-header">
              <div class="event-icon">🌍</div>
              <h3>Annual International 6's Tournament</h3>
            </div>
            <p class="event-description">
              The Granada Oval hosts the annual Granada International Sixes Festival, a highly 
              anticipated event that brings together teams from across Europe and further afield 
              for a fast-paced, exciting tournament.
            </p>
            <div class="event-highlights">
              <h4>What to Expect:</h4>
              <ul>
                <li>🏆 International teams competing</li>
                <li>⚡ Fast-paced 6-a-side cricket</li>
                <li>🌄 Stunning Sierra Nevada backdrop</li>
                <li>🍻 Bar and refreshments</li>
                <li>🎊 Celebration atmosphere</li>
                <li>🏅 Trophy presentations</li>
              </ul>
            </div>
            <p class="event-note">
              This tournament has become one of the premier cricket events in Spain, attracting 
              teams and spectators from across Europe. It's an unforgettable weekend of cricket!
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Upcoming Events Calendar -->
    <section class="section calendar-section">
      <div class="container">
        <h2 class="section-title">What's Coming Up?</h2>
        <p class="section-subtitle">Check out our upcoming matches, training sessions, and events</p>

        <div class="calendar-grid">
          <div v-for="event in upcomingEvents" :key="event.id" class="calendar-event-card card">
            <div class="event-date-badge">
              <div class="date-day">{{ event.day }}</div>
              <div class="date-month">{{ event.month }}</div>
            </div>
            <div class="event-info">
              <h3>{{ event.title }}</h3>
              <div class="event-meta">
                <span class="meta-item">
                  <span class="meta-icon">📍</span>
                  {{ event.location }}
                </span>
                <span class="meta-item">
                  <span class="meta-icon">🕐</span>
                  {{ event.time }}
                </span>
                <span class="meta-item" v-if="event.type">
                  <span class="meta-icon">🏷️</span>
                  {{ event.type }}
                </span>
              </div>
              <p class="event-details">{{ event.description }}</p>
            </div>
          </div>
        </div>

        <div class="calendar-note">
          <p>
            For the most up-to-date information on fixtures, training times, and events, 
            please follow us on Facebook where we post regular updates.
          </p>
        </div>
      </div>
    </section>

    <!-- Get Involved Section -->
    <section class="section get-involved-section">
      <div class="container">
        <h2 class="section-title">Get Involved</h2>
        <p class="section-subtitle">
          We are always looking for new players and supporters to join our journey
        </p>

        <div class="involvement-grid">
          <div class="involvement-card card">
            <div class="involvement-icon">🏏</div>
            <h3>Play Cricket</h3>
            <p>
              Whether you're a seasoned player or have never held a bat before, you are 
              welcome here. Join our training sessions and matches.
            </p>
            <RouterLink to="/get-involved" class="involvement-link">Learn More →</RouterLink>
          </div>

          <div class="involvement-card card">
            <div class="involvement-icon">🤝</div>
            <h3>Volunteer</h3>
            <p>
              Help with match organization, event planning, ground maintenance, or social 
              media. Every contribution makes a difference.
            </p>
            <RouterLink to="/contact" class="involvement-link">Get In Touch →</RouterLink>
          </div>

          <div class="involvement-card card">
            <div class="involvement-icon">👨‍👩‍👧‍👦</div>
            <h3>Attend Events</h3>
            <p>
              Come watch a match, bring your family to The Big Day Out, or join us for 
              the Christmas Party. All are welcome!
            </p>
            <a href="#calendar" class="involvement-link">View Calendar →</a>
          </div>

          <div class="involvement-card card">
            <div class="involvement-icon">🎟️</div>
            <h3>Become a Member</h3>
            <p>
              Support the club through membership. Choose from Player, Community, or 
              Founding Padres memberships.
            </p>
            <RouterLink to="/shop" class="involvement-link">View Memberships →</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Follow Us Section -->
    <section class="section follow-section">
      <div class="container">
        <div class="follow-content">
          <h2>Stay Connected</h2>
          <p class="follow-description">
            For the latest updates on matches, events, and community news, be sure to follow us 
            on our social media channels. We post regular updates, photos, and announcements.
          </p>
          
          <div class="social-buttons">
            <a href="https://facebook.com/GranadaCricketClub" target="_blank" class="social-button facebook">
              <span class="social-icon">📘</span>
              <span class="social-info">
                <span class="social-name">Facebook</span>
                <span class="social-handle">@GranadaCricketClub</span>
              </span>
            </a>
            
            <a href="#" class="social-button twitter">
              <span class="social-icon">🐦</span>
              <span class="social-info">
                <span class="social-name">Twitter</span>
                <span class="social-handle">@GranadaCricket</span>
              </span>
            </a>
            
            <a href="#" class="social-button instagram">
              <span class="social-icon">📷</span>
              <span class="social-info">
                <span class="social-name">Instagram</span>
                <span class="social-handle">@granadacricketclub</span>
              </span>
            </a>
          </div>

          <div class="newsletter-signup">
            <h3>Sign Up for Our Newsletter</h3>
            <p>Get match updates, event invitations, and club news delivered to your inbox.</p>
            <div class="signup-form">
              <input type="email" placeholder="Enter your email" class="email-input">
              <button class="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const upcomingEvents = ref([
  {
    id: 1,
    day: '25',
    month: 'Oct',
    title: 'LADC T20 Match',
    location: 'Granada Oval',
    time: '3:00 PM',
    type: 'League Match',
    description: 'GCC vs Costa del Sol Cricket Club - Important league fixture'
  },
  {
    id: 2,
    day: '28',
    month: 'Oct',
    title: 'Training Session',
    location: 'Granada Oval',
    time: '10:00 AM',
    type: 'Training',
    description: 'Weekly training for all players - batting and bowling drills'
  },
  {
    id: 3,
    day: '02',
    month: 'Nov',
    title: 'Junior Cricket Training',
    location: 'Granada Oval',
    time: '10:00 AM',
    type: 'Junior Training',
    description: 'Free session for young cricketers aged 8-16'
  },
  {
    id: 4,
    day: '08',
    month: 'Nov',
    title: 'Women\'s Training Session',
    location: 'Granada Oval',
    time: '11:00 AM',
    type: 'Training',
    description: 'Dedicated training session for women\'s cricket'
  },
  {
    id: 5,
    day: '15',
    month: 'Nov',
    title: 'Annual International 6\'s Tournament',
    location: 'Granada Oval',
    time: 'All Day',
    type: 'Tournament',
    description: 'Teams from across Europe compete in our flagship tournament'
  },
  {
    id: 6,
    day: '15',
    month: 'Dec',
    title: 'Christmas Party',
    location: 'TBA',
    time: '7:00 PM',
    type: 'Social Event',
    description: 'Annual Christmas celebration and fundraiser with dinner, drinks, and awards'
  }
])
</script>

<style scoped>
.page-hero {
  background: url('../assets/Christmas Dinner.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: white;
  padding: 180px 0 160px;
  min-height: 700px;
  position: relative;
  overflow: hidden;
  text-align: center;
}

.page-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 0;
}

.page-hero .container {
  position: relative;
  z-index: 1;
}

.page-hero h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 16px;
}

.page-hero p {
  font-size: 1.5rem;
  opacity: 0.95;
}

/* Community Intro */
.community-intro-section {
  background: white;
}

.community-intro-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}

.intro-text p {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 20px;
}

/* Annual Events */
.annual-events-section {
  background: var(--bg-gray);
}

.events-grid {
  display: grid;
  gap: 32px;
  margin-top: 48px;
}

.event-feature-card {
  padding: 40px;
  position: relative;
}

.event-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  background: var(--accent-color);
  color: var(--text-dark);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.event-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.event-icon {
  font-size: 4rem;
}

.event-header h3 {
  font-size: 2rem;
  color: var(--text-dark);
}

.event-description {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 32px;
}

.event-highlights {
  background: white;
  padding: 24px;
  border-radius: 8px;
  margin-bottom: 24px;
}

.event-highlights h4 {
  font-size: 1.125rem;
  color: var(--text-dark);
  margin-bottom: 16px;
}

.event-highlights ul {
  list-style: none;
  padding: 0;
}

.event-highlights li {
  padding: 8px 0;
  color: var(--text-dark);
  border-bottom: 1px solid var(--border-color);
}

.event-highlights li:last-child {
  border-bottom: none;
}

.event-note {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-dark);
  font-style: italic;
  padding: 20px;
  background: rgba(26, 115, 232, 0.05);
  border-left: 4px solid var(--primary-color);
  border-radius: 4px;
}

/* Calendar Section */
.calendar-section {
  background: white;
}

.calendar-grid {
  display: grid;
  gap: 24px;
  margin-top: 40px;
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}

.calendar-event-card {
  display: flex;
  gap: 24px;
  padding: 24px;
  transition: all 0.3s ease;
}

.calendar-event-card:hover {
  transform: translateX(8px);
  box-shadow: var(--shadow-lg);
}

.event-date-badge {
  background: var(--primary-color);
  color: white;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
  min-width: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-shrink: 0;
}

.date-day {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
}

.date-month {
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-top: 4px;
}

.event-info {
  flex: 1;
}

.event-info h3 {
  font-size: 1.25rem;
  margin-bottom: 12px;
  color: var(--text-dark);
}

.event-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 12px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  color: var(--text-light);
}

.meta-icon {
  font-size: 1rem;
}

.event-details {
  color: var(--text-dark);
  line-height: 1.6;
}

.calendar-note {
  margin-top: 40px;
  padding: 24px;
  background: var(--bg-gray);
  border-radius: 12px;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.calendar-note p {
  font-size: 1rem;
  color: var(--text-light);
  line-height: 1.6;
}

/* Get Involved Section */
.get-involved-section {
  background: var(--bg-gray);
}

.involvement-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 40px;
}

.involvement-card {
  padding: 32px;
  text-align: center;
}

.involvement-icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
}

.involvement-card h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.involvement-card p {
  color: var(--text-light);
  line-height: 1.7;
  margin-bottom: 20px;
}

.involvement-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.involvement-link:hover {
  color: var(--secondary-color);
  text-decoration: underline;
}

/* Follow Section */
.follow-section {
  background: linear-gradient(135deg, var(--cricket-green) 0%, #1a4010 100%);
  color: white;
}

.follow-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.follow-content h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.follow-description {
  font-size: 1.125rem;
  line-height: 1.7;
  margin-bottom: 40px;
  opacity: 0.9;
}

.social-buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 48px;
}

.social-button {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
}

.social-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
}

.social-icon {
  font-size: 2.5rem;
}

.social-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.social-name {
  font-size: 1.25rem;
  font-weight: 700;
}

.social-handle {
  font-size: 0.875rem;
  opacity: 0.8;
}

.newsletter-signup {
  padding: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.newsletter-signup h3 {
  font-size: 1.75rem;
  margin-bottom: 12px;
}

.newsletter-signup p {
  font-size: 1rem;
  margin-bottom: 24px;
  opacity: 0.9;
}

.signup-form {
  display: flex;
  gap: 12px;
  max-width: 500px;
  margin: 0 auto;
}

.email-input {
  flex: 1;
  padding: 14px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 2.5rem;
  }

  .page-hero p {
    font-size: 1.25rem;
  }

  .event-header {
    flex-direction: column;
    text-align: center;
  }

  .event-header h3 {
    font-size: 1.5rem;
  }

  .calendar-event-card {
    flex-direction: column;
  }

  .event-date-badge {
    width: 100%;
  }

  .event-meta {
    flex-direction: column;
    gap: 8px;
  }

  .involvement-grid {
    grid-template-columns: 1fr;
  }

  .signup-form {
    flex-direction: column;
  }
}

/* Mobile refinements */
@media (max-width: 768px) {
  .page-hero {
    padding: 112px 0 96px;
    min-height: 420px;
  }
}

@media (max-width: 480px) {
  .page-hero h1 {
    font-size: 2rem;
  }

  .page-hero p {
    font-size: 1.0625rem;
  }
}
</style>

