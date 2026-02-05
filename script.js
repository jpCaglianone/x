// Toggle navigation menu visibility
function toggleMenu() {
  const navMenu = document.querySelector('nav ul');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }
});

// Filter projects by category
function filterProjects(category) {
  const projects = document.querySelectorAll('.project-item');
  projects.forEach(project => {
    if (category === 'all' || project.dataset.category === category) {
      project.style.display = 'block';
    } else {
      project.style.display = 'none';
    }
  });
}

// Lightbox effect for project images
function openLightbox(imageSrc, imageAlt) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <span class="close-lightbox">&times;</span>
    <img src="${imageSrc}" alt="${imageAlt}">
  `;
  document.body.appendChild(lightbox);

  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target.classList.contains('close-lightbox')) {
      lightbox.remove();
    }
  });
}

// Add lightbox click handlers to project images
document.addEventListener('DOMContentLoaded', function() {
  const projectImages = document.querySelectorAll('.project-item img');
  projectImages.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function() {
      openLightbox(this.src, this.alt);
    });
  });
});

// Form validation for contact form
function validateForm(event) {
  event.preventDefault();
  
  const form = event.target;
  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const messageInput = form.querySelector('textarea[name="message"]');
  
  let isValid = true;

  // Validate name
  if (!nameInput.value.trim()) {
    showError(nameInput, 'Name is required');
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    showError(emailInput, 'Email is required');
    isValid = false;
  } else if (!emailPattern.test(emailInput.value)) {
    showError(emailInput, 'Please enter a valid email address');
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Validate message
  if (!messageInput.value.trim()) {
    showError(messageInput, 'Message is required');
    isValid = false;
  } else {
    clearError(messageInput);
  }

  if (isValid) {
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  }
}

// Helper function to show error messages
function showError(input, message) {
  input.classList.add('error');
  let errorElement = input.nextElementSibling;
  if (!errorElement || !errorElement.classList.contains('error-message')) {
    errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    input.parentNode.insertBefore(errorElement, input.nextSibling);
  }
  errorElement.textContent = message;
}

// Helper function to clear error messages
function clearError(input) {
  input.classList.remove('error');
  const errorElement = input.nextElementSibling;
  if (errorElement && errorElement.classList.contains('error-message')) {
    errorElement.remove();
  }
}

// Attach form validation on page load
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', validateForm);
  }
});
