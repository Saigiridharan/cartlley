// Navbar scroll effect
window.addEventListener('scroll', () => document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 50));

// Page transitions
function transitionTo(url) {
  const transition = document.getElementById('transition');
    transition.style.opacity = '1';
      setTimeout(() => window.location.href = url, 500);
      }

      // Product filter (for products.html)
      function filterProducts(category) {
        const products = document.querySelectorAll('.product');
          const buttons = document.querySelectorAll('.filters button');
            buttons.forEach(btn => btn.classList.remove('active'));
              event.target.classList.add('active');
                
                  products.forEach(product => {
                      if (category === 'all' || product.dataset.category === category) {
                            product.style.display = 'block';
                                  setTimeout(() => product.classList.add('visible'), 100);
                                      } else {
                                            product.classList.remove('visible');
                                                  product.style.display = 'none';
                                                      }
                                                        });
                                                        }

                                                        // Intersection Observer for animations
                                                        const observer = new IntersectionObserver((entries) => {
                                                          entries.forEach(entry => {
                                                              if (entry.isIntersecting) entry.target.classList.add('visible');
                                                                });
                                                                });
                                                                document.querySelectorAll('.product').forEach(p => observer.observe(p));

                                                                // Form submission (prevent default for demo)
                                                                document.querySelector('form')?.addEventListener('submit', e => {
                                                                  e.preventDefault();
                                                                    alert('Message sent! (Demo)');
                                                                    });