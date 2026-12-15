<template>
  <main class="shop-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1>Membership & Shop</h1>
        <p>Join the club and support Granada cricket</p>
      </div>
    </section>

    <!-- Membership Intro -->
    <section class="section membership-intro-section">
      <div class="container">
        <div class="intro-content">
          <h2 class="section-title">Become a Member</h2>
          <p class="intro-text">
            To be a part of the club, a range of memberships have been created that allow you to 
            have a close association with the GCC, and at the same time, help the club by raising 
            funds for the operation of the GCC. Choose the membership that's right for you:
          </p>
        </div>
      </div>
    </section>

    <!-- Membership Options -->
    <section class="section memberships-section">
      <div class="container">
        <!-- Founding Padres -->
        <div class="membership-feature-card card founding-padres">
          <div class="membership-badge">Limited Opportunity</div>
          <div class="membership-header">
            <div class="membership-icon">⭐</div>
            <div class="membership-title-group">
              <h2>Founding Padres Membership</h2>
              <p class="membership-tagline">'Field of Dreams' Foundation Membership</p>
            </div>
          </div>

          <div class="membership-price">
            <span class="price-label">One-time Investment</span>
            <span class="price-amount">Contact for Details</span>
          </div>

          <p class="membership-description">
            This is a <strong>one-time opportunity</strong> to be part of the launch of the club 
            and oval through a 'Field of Dreams' Foundation Membership. This membership is for 
            those who would like to be part of the club launch and be recognized as a foundation 
            member who supported the club to get it on its feet.
          </p>

          <div class="membership-benefits">
            <h3>Foundation Member Benefits:</h3>
            <ul>
              <li>✓ <strong>Limited edition foundation shirt and baggy red hat</strong></li>
              <li>✓ <strong>Foundation Membership keyring</strong></li>
              <li>✓ <strong>Fence 'picket' with your name featured at the GOval</strong></li>
              <li>✓ <strong>Lifetime Player Membership</strong> of the GCC (value of €50 per year)</li>
              <li>✓ <strong>Free entry to all GCC games</strong></li>
              <li>✓ <strong>Subscription to the GCC News</strong></li>
              <li>✓ <strong>All Player Membership benefits for life</strong></li>
            </ul>
          </div>

          <div class="founding-members">
            <h4>Our 19 Founding Padres:</h4>
            <div class="members-grid">
              <span v-for="member in foundingPadres" :key="member" class="member-name">
                {{ member }}
              </span>
            </div>
            <p class="join-message">
              If you are interested in joining these life members, please contact 
              <strong>Andy Applin on 645 639 172</strong>.
            </p>
          </div>

          <div class="membership-cta">
            <RouterLink to="/contact" class="btn btn-primary">Enquire About Founding Membership</RouterLink>
          </div>
        </div>

        <!-- Player & Community Memberships Grid -->
        <div class="standard-memberships-grid">
          <!-- Player Membership -->
          <div class="membership-card card">
            <div class="card-header player-header">
              <div class="membership-icon">🏏</div>
              <h2>Player Membership</h2>
              <p class="membership-type">Annual Membership</p>
            </div>

            <div class="membership-price">
              <span class="price-amount">€100</span>
              <span class="price-period">per year</span>
            </div>

            <p class="membership-description">
              An annual membership offered to those interested in training and playing for the GCC, 
              which is payable upon their first game.
            </p>

            <div class="membership-benefits">
              <h3>Player Benefits:</h3>
              <ul>
                <li>✓ Ability to use GOval training facilities</li>
                <li>✓ Attend all training sessions</li>
                <li>✓ Use GCC equipment and club facilities</li>
                <li>✓ Play in GCC games</li>
                <li>✓ Voting rights and playing insurance</li>
                <li>✓ Profile on the GCC website</li>
                <li>✓ Recognition in club magazine and social media</li>
                <li>✓ Player member discount on drinks at the GOval</li>
                <li>✓ Subscription to the GCC News</li>
              </ul>
            </div>

            <div class="membership-note">
              <p>
                Join up at training, on match day, or contact the club through our Facebook page.
              </p>
            </div>

            <div class="membership-cta">
              <RouterLink to="/contact" class="btn btn-primary">Join as a Player</RouterLink>
            </div>
          </div>

          <!-- Community Membership -->
          <div class="membership-card card">
            <div class="card-header community-header">
              <div class="membership-icon">🤝</div>
              <h2>Community Membership</h2>
              <p class="membership-type">Annual Membership</p>
            </div>

            <div class="membership-price">
              <span class="price-amount">€40</span>
              <span class="price-period">per year</span>
            </div>

            <p class="membership-description">
              If you'd like to be a part of the GCC, maybe come to some trainings, and at the 
              same time help the club out, become a community member!
            </p>

            <div class="membership-benefits">
              <h3>Community Benefits:</h3>
              <ul>
                <li>✓ Ability to use GOval training facilities</li>
                <li>✓ Attend up to 10 training sessions</li>
                <li>✓ Use GCC equipment and club facilities</li>
                <li>✓ Play in up to 2 GCC games</li>
                <li>✓ Includes playing insurance</li>
                <li>✓ Recognition on club website and social media</li>
                <li>✓ Player member discount on drinks at the GOval</li>
                <li>✓ Subscription to the GCC News</li>
                <li>✓ <strong>Includes a GCC keyring or drinks holder</strong></li>
              </ul>
            </div>

            <div class="membership-note">
              <p>
                Perfect for supporters, casual players, or those wanting to try cricket! 
                Join up on match day or contact the club through our Facebook page.
              </p>
            </div>

            <div class="membership-cta">
              <RouterLink to="/contact" class="btn btn-primary">Join as a Community Member</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison Table -->
    <section class="section comparison-section">
      <div class="container">
        <h2 class="section-title">Membership Comparison</h2>
        <p class="section-subtitle">Compare what each membership offers</p>

        <div class="comparison-table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Benefits</th>
                <th>Founding Padres</th>
                <th>Player</th>
                <th>Community</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Training Facilities Access</td>
                <td>✅ Lifetime</td>
                <td>✅ Unlimited</td>
                <td>✅ 10 sessions</td>
              </tr>
              <tr>
                <td>Play in GCC Games</td>
                <td>✅ Lifetime</td>
                <td>✅ Unlimited</td>
                <td>✅ 2 games</td>
              </tr>
              <tr>
                <td>Equipment & Facilities</td>
                <td>✅</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Playing Insurance</td>
                <td>✅</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>GCC News Subscription</td>
                <td>✅</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Drinks Discount</td>
                <td>✅</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Website/Social Media Profile</td>
                <td>✅</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Voting Rights</td>
                <td>✅</td>
                <td>✅</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Free Entry to Games</td>
                <td>✅ Lifetime</td>
                <td>❌</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Name on GOval Fence</td>
                <td>✅</td>
                <td>❌</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Foundation Shirt & Hat</td>
                <td>✅</td>
                <td>❌</td>
                <td>❌</td>
              </tr>
              <tr>
                <td>Welcome Gift</td>
                <td>✅ Keyring</td>
                <td>❌</td>
                <td>✅ Keyring/Holder</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Merchandise Section -->
    <section class="section merchandise-section">
      <div class="container">
        <h2 class="section-title">GCC Merchandise</h2>
        <p class="section-subtitle">Show your support with official GCC gear</p>

        <div class="merchandise-content">
          <div class="merch-info card">
            <div class="merch-icon">🛍️</div>
            <h3>Official GCC Merchandise</h3>
            <p>
              We're currently developing our online merchandise store. In the meantime, 
              merchandise including shirts, hats, and other GCC-branded items are available 
              for purchase at the ground on match days or through direct contact.
            </p>
            <p class="merch-note">
              <strong>Coming Soon:</strong> Full online shop with jerseys, caps, training gear, 
              and more. Watch this space!
            </p>
            <div class="merch-cta">
              <RouterLink to="/contact" class="btn btn-secondary">Enquire About Merchandise</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Join Section -->
    <section class="section why-join-section">
      <div class="container">
        <h2 class="section-title">Why Become a Member?</h2>
        <p class="section-subtitle">Your membership supports the club and the community</p>

        <div class="why-join-grid">
          <div class="why-card card">
            <div class="why-icon">🏟️</div>
            <h3>Support the GOval</h3>
            <p>
              Your membership fees directly support the maintenance and improvement of the 
              Granada Oval, ensuring it remains a premier cricket venue in Spain.
            </p>
          </div>

          <div class="why-card card">
            <div class="why-icon">🏏</div>
            <h3>Grow the Game</h3>
            <p>
              Help us develop cricket in Spain by supporting equipment purchases, coaching 
              programs, and junior cricket initiatives.
            </p>
          </div>

          <div class="why-card card">
            <div class="why-icon">🤝</div>
            <h3>Join a Community</h3>
            <p>
              Become part of a vibrant, diverse community of cricket lovers. Make friends, 
              enjoy social events, and be part of something special.
            </p>
          </div>

          <div class="why-card card">
            <div class="why-icon">🌟</div>
            <h3>Be Part of History</h3>
            <p>
              You're not just joining a club; you're helping write the story of cricket in 
              Granada and contributing to a unique sporting legacy.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="section final-cta-section">
      <div class="container">
        <div class="final-cta-content">
          <h2>Ready to Join?</h2>
          <p>
            Choose your membership level and become part of the Granada Cricket Club family today. 
            Whether you're a player, supporter, or founding member, there's a place for you here.
          </p>
          <div class="cta-buttons">
            <RouterLink to="/contact" class="btn btn-primary">Get In Touch</RouterLink>
            <a href="https://facebook.com/GranadaCricketClub" target="_blank" class="btn btn-secondary">
              Contact via Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const foundingPadres = ref([
  'Richie Abbott',
  'Andy Applin',
  'Chris Brown',
  'Neil Davey',
  'Todd Davey',
  'Mike Epps',
  'Kathy Epps',
  'Martin Thow',
  'Mike Dodd',
  'Upesh Padhair-Tutto',
  'Sam Piper',
  'Gerry O\'Brien',
  'Gary Randall',
  'Stuart Ross',
  'Garry Sharp',
  'Phillip Townsend',
  'Suman Kalyan',
  'Sidharth Kondapuram'
])
</script>

<style scoped>
.page-hero {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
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

/* Membership Intro */
.membership-intro-section {
  background: white;
}

.intro-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}

.intro-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
}

/* Memberships Section */
.memberships-section {
  background: var(--bg-gray);
}

/* Founding Padres Card */
.membership-feature-card {
  padding: 48px;
  margin-bottom: 48px;
  position: relative;
  border: 3px solid var(--accent-color);
}

.founding-padres {
  background: linear-gradient(135deg, #fff9e6 0%, #ffffff 100%);
}

.membership-badge {
  position: absolute;
  top: 24px;
  right: 24px;
  background: var(--accent-color);
  color: var(--text-dark);
  padding: 8px 20px;
  border-radius: 24px;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
}

.membership-header {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.membership-icon {
  font-size: 5rem;
}

.membership-title-group h2 {
  font-size: 2.5rem;
  color: var(--text-dark);
  margin-bottom: 8px;
}

.membership-tagline {
  font-size: 1.125rem;
  color: var(--text-light);
  font-style: italic;
}

.membership-price {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  background: white;
  border-radius: 12px;
  margin-bottom: 24px;
}

.price-label {
  font-size: 0.875rem;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.price-amount {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--primary-color);
}

.price-period {
  font-size: 1rem;
  color: var(--text-light);
  margin-top: 4px;
}

.membership-description {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 32px;
}

.membership-benefits {
  background: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 32px;
}

.membership-benefits h3 {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: var(--text-dark);
}

.membership-benefits ul {
  list-style: none;
  padding: 0;
}

.membership-benefits li {
  padding: 12px 0;
  color: var(--text-dark);
  font-size: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.membership-benefits li:last-child {
  border-bottom: none;
}

.founding-members {
  background: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 32px;
}

.founding-members h4 {
  font-size: 1.25rem;
  margin-bottom: 20px;
  color: var(--text-dark);
  text-align: center;
}

.members-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.member-name {
  padding: 10px;
  background: var(--bg-gray);
  border-radius: 6px;
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-dark);
  font-weight: 500;
}

.join-message {
  text-align: center;
  font-size: 1rem;
  color: var(--text-light);
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid var(--border-color);
}

.membership-cta {
  text-align: center;
}

/* Standard Memberships Grid */
.standard-memberships-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 32px;
}

.membership-card {
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.card-header {
  text-align: center;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 3px solid var(--border-color);
}

.player-header {
  border-bottom-color: var(--primary-color);
}

.community-header {
  border-bottom-color: var(--secondary-color);
}

.card-header .membership-icon {
  font-size: 4rem;
  margin-bottom: 16px;
}

.card-header h2 {
  font-size: 2rem;
  color: var(--text-dark);
  margin-bottom: 8px;
}

.membership-type {
  font-size: 1rem;
  color: var(--text-light);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.membership-card .membership-price {
  background: var(--bg-gray);
}

.membership-card .price-amount {
  font-size: 3rem;
}

.membership-note {
  padding: 20px;
  background: rgba(26, 115, 232, 0.05);
  border-left: 4px solid var(--primary-color);
  border-radius: 4px;
  margin-top: 24px;
  margin-bottom: 24px;
}

.membership-note p {
  color: var(--text-dark);
  line-height: 1.7;
  margin: 0;
}

/* Comparison Section */
.comparison-section {
  background: white;
}

.comparison-table-wrapper {
  overflow-x: auto;
  margin-top: 40px;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: var(--shadow-sm);
  border-radius: 12px;
  overflow: hidden;
}

.comparison-table thead {
  background: var(--primary-color);
  color: white;
}

.comparison-table th,
.comparison-table td {
  padding: 16px 20px;
  text-align: left;
}

.comparison-table th {
  font-weight: 700;
  font-size: 1.125rem;
}

.comparison-table tbody tr {
  border-bottom: 1px solid var(--border-color);
}

.comparison-table tbody tr:last-child {
  border-bottom: none;
}

.comparison-table tbody tr:hover {
  background: var(--bg-gray);
}

.comparison-table td:first-child {
  font-weight: 600;
  color: var(--text-dark);
}

.comparison-table td:not(:first-child) {
  text-align: center;
  color: var(--text-light);
}

/* Merchandise Section */
.merchandise-section {
  background: var(--bg-gray);
}

.merchandise-content {
  max-width: 800px;
  margin: 0 auto;
}

.merch-info {
  padding: 48px;
  text-align: center;
}

.merch-icon {
  font-size: 4rem;
  margin-bottom: 24px;
}

.merch-info h3 {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--text-dark);
}

.merch-info p {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 20px;
}

.merch-note {
  padding: 20px;
  background: var(--bg-gray);
  border-radius: 8px;
  margin-bottom: 24px;
}

.merch-cta {
  margin-top: 32px;
}

/* Why Join Section */
.why-join-section {
  background: white;
}

.why-join-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 40px;
}

.why-card {
  padding: 32px;
  text-align: center;
}

.why-icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
}

.why-card h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-dark);
}

.why-card p {
  color: var(--text-light);
  line-height: 1.7;
}

/* Final CTA Section */
.final-cta-section {
  background: linear-gradient(135deg, var(--cricket-green) 0%, #1a4010 100%);
  color: white;
}

.final-cta-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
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
@media (max-width: 968px) {
  .standard-memberships-grid {
    grid-template-columns: 1fr;
  }

  .membership-header {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 2.5rem;
  }

  .page-hero p {
    font-size: 1.25rem;
  }

  .membership-feature-card {
    padding: 32px 24px;
  }

  .membership-badge {
    top: 16px;
    right: 16px;
    font-size: 0.75rem;
    padding: 6px 12px;
  }

  .membership-title-group h2 {
    font-size: 1.75rem;
  }

  .members-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }

  .comparison-table {
    font-size: 0.875rem;
  }

  .comparison-table th,
  .comparison-table td {
    padding: 12px 10px;
  }

  .why-join-grid {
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
    padding: 56px 0;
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

