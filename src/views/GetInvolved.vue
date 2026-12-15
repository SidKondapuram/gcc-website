<template>
  <main class="get-involved-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1>Join the Granada Cricket Family</h1>
        <p>Whether you're an experienced player or new to Granada, we'd love for you to be part of our club</p>
      </div>
    </section>

    <!-- For Players Section -->
    <section class="section players-section">
      <div class="container">
        <div class="intro-content">
          <h2 class="section-title">For Players: Step Onto the Pitch</h2>
          <p class="section-subtitle">
            We welcome players of all ages and genders to join our teams. Our club offers a competitive 
            and supportive environment to develop your skills, enjoy the game, and compete in the 
            Andalusian Cricket League (LADC).
          </p>
        </div>

        <div class="player-types-grid">
          <div class="player-type-card card">
            <div class="type-icon">🏏</div>
            <h3>Men's Cricket</h3>
            <p>
              Compete in our T20 and 40-over league matches in the Liga Andaluza, as well as 
              friendly social games and tours. We're always looking for passionate cricketers 
              to strengthen our squad.
            </p>
            <ul class="features-list">
              <li>✓ LADC T20 League matches</li>
              <li>✓ LADC 40-over League matches</li>
              <li>✓ Friendly matches & social games</li>
              <li>✓ Cricket tours</li>
            </ul>
          </div>

          <div class="player-type-card card">
            <div class="type-icon">🌟</div>
            <h3>Women's Cricket</h3>
            <p>
              We are committed to growing women's cricket in the region and offer dedicated 
              training sessions and friendly matches. We are always looking for new players 
              to join our exciting team.
            </p>
            <ul class="features-list">
              <li>✓ Dedicated women's training sessions</li>
              <li>✓ Friendly matches</li>
              <li>✓ Supportive and welcoming environment</li>
              <li>✓ All skill levels welcome</li>
            </ul>
          </div>

          <div class="player-type-card card">
            <div class="type-icon">👶</div>
            <h3>Junior Cricket</h3>
            <p>
              We run training sessions to help young cricketers learn the fundamentals of the 
              game, develop their skills, and have fun. These sessions are a great way to 
              introduce the sport to the next generation.
            </p>
            <ul class="features-list">
              <li>✓ Age-appropriate coaching</li>
              <li>✓ Learn cricket fundamentals</li>
              <li>✓ Skill development focus</li>
              <li>✓ Fun and engaging sessions</li>
            </ul>
          </div>
        </div>

        <div class="player-cta">
          <p class="cta-text">
            <strong>If you're interested in playing, please get in touch!</strong> 
            Our team captain will be happy to answer any questions and help you get started.
          </p>
          <RouterLink to="/contact" class="btn btn-primary">Contact Us to Join</RouterLink>
        </div>
      </div>
    </section>

    <!-- The Team Section -->
    <section class="section team-info-section">
      <div class="container">
        <h2 class="section-title">The Granada Cricket Club Team</h2>
        <p class="section-subtitle">
          The Granada Cricket Club is a proud member of the Andalusian Cricket League (LADC), 
          a key competition within Cricket España
        </p>

        <div class="league-info">
          <div class="league-card card">
            <h3>🏆 Liga Andaluza de Cricket (LADC)</h3>
            <p>
              The league features both <strong>T20</strong> and <strong>40-over</strong> formats, 
              providing a dynamic and challenging environment for players of all skill levels. 
              We compete against:
            </p>
            <ul class="teams-list">
              <li>Costa del Sol Cricket Club</li>
              <li>Málaga Tech Cricket Club</li>
              <li>Madrid Utd Cricket Club</li>
            </ul>
            <p>
              We are passionate about growing the game and are always seeking new players to 
              join our community. Whether you're a seasoned veteran or new to the sport, 
              you'll find a place on our team.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Training Section -->
    <section class="section training-section">
      <div class="container">
        <h2 class="section-title">Training & Development</h2>
        <p class="section-subtitle">Regular training sessions at the Granada Oval for all levels</p>

        <div class="training-grid">
          <div class="training-card card">
            <div class="training-icon">📅</div>
            <h3>Weekly Training</h3>
            <p>
              Regular training sessions are held at the Granada Oval with expert coaching 
              and practice facilities.
            </p>
            <div class="training-details">
              <p><strong>Location:</strong> Km 5, Ctra, 18102 Purchil, Granada</p>
              <p><strong>Facilities:</strong> Full cricket equipment available</p>
              <p><strong>All levels welcome</strong></p>
            </div>
          </div>

          <div class="training-card card">
            <div class="training-icon">👨‍🏫</div>
            <h3>Expert Coaching</h3>
            <p>
              Learn from experienced coaches focused on development and performance. 
              We work on batting, bowling, fielding, and match strategy.
            </p>
            <div class="training-details">
              <p><strong>Batting technique</strong></p>
              <p><strong>Bowling skills</strong></p>
              <p><strong>Fielding drills</strong></p>
              <p><strong>Match tactics</strong></p>
            </div>
          </div>

          <div class="training-card card">
            <div class="training-icon">🎯</div>
            <h3>Player Development</h3>
            <p>
              We're committed to helping every player improve and reach their potential, 
              whether you're aiming to join the first team or just learning the game.
            </p>
            <div class="training-details">
              <p><strong>Individual skill development</strong></p>
              <p><strong>Match preparation</strong></p>
              <p><strong>Fitness and conditioning</strong></p>
              <p><strong>Performance tracking</strong></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Fixtures & Results -->
    <section class="section fixtures-section">
      <div class="container">
        <h2 class="section-title">Season Schedule & Fixtures</h2>
        <p class="section-subtitle">Our season is packed with competitive matches and friendly games</p>

        <div class="fixtures-content">
          <div class="fixtures-types">
            <div class="fixture-type-card card">
              <h3>🏆 League Matches</h3>
              <p>
                Competing against teams from across Andalusia in both 40-over and T20 formats. 
                Regular league matches throughout the season.
              </p>
            </div>

            <div class="fixture-type-card card">
              <h3>🤝 Social & Friendly Games</h3>
              <p>
                We organize regular social games for players of all abilities, offering a 
                relaxed environment to enjoy the sport.
              </p>
            </div>

            <div class="fixture-type-card card">
              <h3>✈️ Tours</h3>
              <p>
                We host touring teams at the Granada Oval and also plan our own tours to 
                other regions. An unforgettable cricket experience!
              </p>
            </div>

            <div class="fixture-type-card card">
              <h3>🌍 International 6's Festival</h3>
              <p>
                The Granada Oval hosts the annual Granada International Sixes Festival, 
                a highly anticipated event bringing together teams from across Europe.
              </p>
            </div>
          </div>

          <div class="fixtures-cta">
            <p>Check our Facebook page for the latest fixtures and results!</p>
            <a href="https://facebook.com/GranadaCricketClub" target="_blank" class="btn btn-primary">
              View Fixtures on Facebook
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- For Community Section -->
    <section class="section community-section">
      <div class="container">
        <h2 class="section-title">For Community: Beyond the Boundary</h2>
        <p class="section-subtitle">
          Not everyone wants to play, but everyone can be a part of the club. Our community 
          is built on the support of our volunteers, members, and fans.
        </p>

        <div class="community-ways-grid">
          <div class="community-card card">
            <div class="community-icon">👏</div>
            <h3>Become a Supporter</h3>
            <p>
              Simply come to a game! The Granada Oval is a welcoming place to watch high-quality 
              cricket and enjoy the atmosphere. Check out our Events page for the season schedule.
            </p>
            <RouterLink to="/events" class="card-link">View Events →</RouterLink>
          </div>

          <div class="community-card card">
            <div class="community-icon">🤝</div>
            <h3>Volunteer</h3>
            <p>
              We are a club run by a dedicated team of volunteers. We'd love your help with 
              everything from match-day organization to social events. Every contribution matters!
            </p>
            <RouterLink to="/contact" class="card-link">Get Involved →</RouterLink>
          </div>

          <div class="community-card card">
            <div class="community-icon">💰</div>
            <h3>Fundraising</h3>
            <p>
              We hold annual events like our Silent Auction to raise funds that directly support 
              the club's growth. Your contribution helps us maintain the oval and invest in equipment.
            </p>
            <RouterLink to="/events" class="card-link">Learn More →</RouterLink>
          </div>

          <div class="community-card card">
            <div class="community-icon">📰</div>
            <h3>Stay in the Loop</h3>
            <p>
              Sign up for our newsletter to get the latest news and updates. Follow us on social 
              media to never miss a match or event.
            </p>
            <a href="https://facebook.com/GranadaCricketClub" target="_blank" class="card-link">
              Follow Us on Facebook →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="section final-cta-section">
      <div class="container">
        <div class="final-cta-content">
          <h2>Ready to Join Us?</h2>
          <p>
            Whether you want to play cricket, volunteer, or simply support the club, 
            we'd love to welcome you to the Granada Cricket family.
          </p>
          <div class="cta-buttons">
            <RouterLink to="/contact" class="btn btn-primary">Get In Touch</RouterLink>
            <RouterLink to="/shop" class="btn btn-secondary">View Membership Options</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
// No reactive data needed for this page
</script>

<style scoped>
.page-hero {
  background: url('../assets/Winners.jpg');
  background-size: cover;
  background-position: center 30%;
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
  max-width: 800px;
  margin: 0 auto;
}

/* Players Section */
.players-section {
  background: white;
}

.intro-content {
  max-width: 900px;
  margin: 0 auto 48px;
  text-align: center;
}

.player-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
}

.player-type-card {
  padding: 40px 32px;
}

.type-icon {
  font-size: 4rem;
  margin-bottom: 24px;
  text-align: center;
}

.player-type-card h3 {
  font-size: 1.75rem;
  margin-bottom: 16px;
  color: var(--text-dark);
  text-align: center;
}

.player-type-card p {
  color: var(--text-light);
  line-height: 1.7;
  margin-bottom: 24px;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  padding: 8px 0;
  color: var(--text-dark);
  font-weight: 500;
  border-bottom: 1px solid var(--border-color);
}

.features-list li:last-child {
  border-bottom: none;
}

.player-cta {
  text-align: center;
  padding: 40px;
  background: var(--bg-gray);
  border-radius: 12px;
  max-width: 800px;
  margin: 0 auto;
}

.cta-text {
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--text-dark);
  margin-bottom: 24px;
}

/* Team Info Section */
.team-info-section {
  background: var(--bg-gray);
}

.league-info {
  max-width: 900px;
  margin: 0 auto;
}

.league-card {
  padding: 48px;
}

.league-card h3 {
  font-size: 1.75rem;
  margin-bottom: 24px;
  color: var(--text-dark);
}

.league-card p {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 20px;
}

.teams-list {
  list-style: none;
  padding: 24px;
  background: var(--bg-gray);
  border-radius: 8px;
  margin: 24px 0;
}

.teams-list li {
  padding: 12px 0;
  font-size: 1.125rem;
  color: var(--text-dark);
  font-weight: 500;
  border-bottom: 1px solid var(--border-color);
}

.teams-list li:last-child {
  border-bottom: none;
}

.teams-list li::before {
  content: "🏏 ";
  margin-right: 8px;
}

/* Training Section */
.training-section {
  background: white;
}

.training-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
  margin-top: 40px;
}

.training-card {
  padding: 40px 32px;
  text-align: center;
}

.training-icon {
  font-size: 4rem;
  margin-bottom: 24px;
}

.training-card h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.training-card p {
  color: var(--text-light);
  line-height: 1.7;
  margin-bottom: 24px;
}

.training-details {
  background: var(--bg-gray);
  padding: 20px;
  border-radius: 8px;
  text-align: left;
}

.training-details p {
  margin-bottom: 8px;
  font-size: 0.875rem;
  color: var(--text-dark);
}

.training-details p:last-child {
  margin-bottom: 0;
}

/* Fixtures Section */
.fixtures-section {
  background: var(--bg-gray);
}

.fixtures-types {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.fixture-type-card {
  padding: 32px;
}

.fixture-type-card h3 {
  font-size: 1.25rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.fixture-type-card p {
  color: var(--text-light);
  line-height: 1.7;
}

.fixtures-cta {
  text-align: center;
  padding: 40px;
  background: white;
  border-radius: 12px;
  max-width: 600px;
  margin: 0 auto;
}

.fixtures-cta p {
  font-size: 1.125rem;
  color: var(--text-dark);
  margin-bottom: 20px;
  font-weight: 500;
}

/* Community Section */
.community-section {
  background: white;
}

.community-ways-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  margin-top: 40px;
}

.community-card {
  padding: 40px 32px;
  text-align: center;
}

.community-icon {
  font-size: 4rem;
  margin-bottom: 24px;
}

.community-card h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.community-card p {
  color: var(--text-light);
  line-height: 1.7;
  margin-bottom: 20px;
}

.card-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.card-link:hover {
  color: var(--secondary-color);
  text-decoration: underline;
}

/* Final CTA Section */
.final-cta-section {
  background: linear-gradient(135deg, var(--cricket-green) 0%, #1a4010 100%);
  color: white;
}

.final-cta-content {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.final-cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.final-cta-content p {
  font-size: 1.25rem;
  margin-bottom: 32px;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 2.5rem;
  }

  .page-hero p {
    font-size: 1.25rem;
  }

  .player-types-grid {
    grid-template-columns: 1fr;
  }

  .training-grid {
    grid-template-columns: 1fr;
  }

  .fixtures-types {
    grid-template-columns: 1fr;
  }

  .community-ways-grid {
    grid-template-columns: 1fr;
  }

  .cta-buttons {
    flex-direction: column;
  }

  .cta-buttons .btn {
    width: 100%;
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

