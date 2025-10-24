
    // Modal logic
    document.getElementById('modalOverlay').style.display = 'flex';

    // On page load, hide everything except modal
    function hideMainContent() {
      document.getElementById('navbar').classList.add('hide');
      document.getElementById('heroSection').classList.add('hide');
      document.getElementById('featureSection').classList.add('hide');
      document.getElementById('footerSection').classList.add('hide');
    }
    hideMainContent();

    // Login logic: show navbar, hero (images), feature, footer after login
    function showAfterLogin() {
      document.getElementById('navbar').classList.remove('hide');
      document.getElementById('heroSection').classList.remove('hide');
      document.getElementById('featureSection').classList.remove('hide');
      document.getElementById('footerSection').classList.remove('hide');
    }

    // Fix login event: respond when pressing Enter or clicking button
    document.getElementById('loginForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      if (email && password) {
        document.getElementById('modalOverlay').style.display = 'none';
        showAfterLogin();
      } else {
        alert('Please enter your email and password.');
      }
    });

    document.getElementById('signupLink').onclick = function(e) {
      e.preventDefault();
      alert('Sign Up: This would open a sign up form.');
    };

    // Navigation links do not show sections after login (only navbar, hero, feature, footer are visible)
    document.getElementById('homeLink').onclick = function(e) { e.preventDefault(); };
    document.getElementById('destLink').onclick = function(e) { e.preventDefault(); };
    document.getElementById('aboutLink').onclick = function(e) { e.preventDefault(); };
    document.getElementById('contactLink').onclick = function(e) { e.preventDefault(); };
  