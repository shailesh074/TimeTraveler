/**
 * Time Traveller Hostel - Premium Interactive Script
 * Award-winning luxury-hospitality feel, smooth animations, fluid mechanics
 */

const initApp = () => {
  // --- 1. Custom Mouse tracking Cursor ---
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  if (window.innerWidth > 1024 && cursor && cursorDot) {
    cursor.style.display = 'block';
    cursorDot.style.display = 'block';
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });
    
    // Add hover effects on luxury elements
    const hoverables = document.querySelectorAll('a, button, .gallery-item, .highlight-card, .room-media-box, label, input, select');
    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursor.style.width = '42px';
        cursor.style.height = '42px';
        cursor.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
        cursor.style.borderColor = '#d4af37';
      });
      item.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.borderColor = '#d4af37';
      });
    });
  }

  // --- 2. Interactive Navigation Scroll Behavior & Mobile Toggle ---
  const navBar = document.getElementById('navbar-luxury');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links-list');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navBar.classList.add('scrolled');
    } else {
      navBar.classList.remove('scrolled');
    }
  });

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinksList.classList.toggle('active');
    });

    // Close on link click
    const navIndividualLinks = document.querySelectorAll('.nav-link, .nav-cta');
    navIndividualLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksList.classList.remove('active');
      });
    });
  }

  // --- 3. Cosmic Motion Graphics Canvas Engine ---
  const canvas = document.getElementById('canvas-motion-graphics');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Handle resize
    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // Temporal system variables
    const particles = [];
    const maxParticles = 65;
    const goldColor = 'rgba(212, 175, 55, 0.45)';
    const goldColorSoft = 'rgba(212, 175, 55, 0.08)';
    const terracottaColor = 'rgba(204, 106, 81, 0.35)';
    
    let mouse = { x: null, y: null, targetX: null, targetY: null };
    
    document.addEventListener('mousemove', (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    });
    
    // Particle class representing floating vintage stardust coordinates
    class MicroCoordinate {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = -(Math.random() * 0.8 + 0.3);
        this.life = Math.random() * 100 + 100;
        this.maxLife = this.life;
        this.color = Math.random() > 0.35 ? goldColor : terracottaColor;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Slight interaction with mouse
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            this.x -= dx * force * 0.03;
            this.y -= dy * force * 0.03;
          }
        }
        
        this.life--;
        if (this.life <= 0 || this.x < 0 || this.x > width || this.y < 0) {
          this.reset();
        }
      }
      
      draw() {
        const opacity = this.life / this.maxLife;
        ctx.fillStyle = this.color.replace('0.45', opacity * 0.4).replace('0.35', opacity * 0.3);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Occasionally draw connection line to nearby particles to look like a timeline web
        for (let i = 0; i < 4; i++) {
          const companion = particles[i];
          if (companion && companion !== this) {
            const d = Math.hypot(this.x - companion.x, this.y - companion.y);
            if (d < 100) {
              ctx.strokeStyle = `rgba(212, 175, 55, ${0.03 * (1 - d/100) * opacity})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(this.x, this.y);
              ctx.lineTo(companion.x, companion.y);
              ctx.stroke();
            }
          }
        }
      }
    }
    
    // Instantiate particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new MicroCoordinate());
    }
    
    // Rotating dials representation (Armillary Celestial dials)
    let dialAngle1 = 0;
    let dialAngle2 = 0;
    let scrollParallaxComp = 0;
    
    window.addEventListener('scroll', () => {
      scrollParallaxComp = window.scrollY * 0.0015;
    });
    
    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      // Interpolate mouse coordinates smoothly
      if (mouse.targetX !== null) {
        if (mouse.x === null) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.1;
          mouse.y += (mouse.targetY - mouse.y) * 0.1;
        }
      }
      
      // Update & Draw particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      // Draw Central Time Machine Mechanism
      const centerX = width / 2;
      const centerY = height / 2 + 30;
      const baseRadius = Math.min(width, height) * 0.28;
      
      dialAngle1 += 0.0015 + scrollParallaxComp * 0.01;
      dialAngle2 -= 0.0008 + scrollParallaxComp * 0.005;
      
      // Apply 3D-tilt visual based on mouse
      let tiltX = 0;
      let tiltY = 0;
      if (mouse.x !== null) {
        tiltX = (mouse.x - width / 2) * 0.03;
        tiltY = (mouse.y - height / 2) * 0.03;
      }
      
      ctx.save();
      ctx.translate(centerX, centerY);
      
      // Ring 1 (Concentric Circle 1 - Outer Gold dotted ring)
      ctx.strokeStyle = goldColorSoft;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(tiltX, tiltY, baseRadius, 0, Math.PI * 2);
      ctx.stroke();
      
      // Concentric Dashed Ring
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.setLineDash([5, 15]);
      ctx.beginPath();
      ctx.arc(tiltX * 0.6, tiltY * 0.6, baseRadius * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Core glowing golden ring
      ctx.save();
      ctx.translate(tiltX * 0.4, tiltY * 0.4);
      ctx.rotate(dialAngle1);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.7, 0, Math.PI * 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.7, Math.PI, Math.PI * 1.6);
      ctx.stroke();
      
      // Outer indicator lines representing temporal marks
      for (let i = 0; i < 12; i++) {
        const radiusInner = baseRadius * 0.67;
        const radiusOuter = baseRadius * 0.73;
        const angle = (i * Math.PI / 6);
        const x1 = Math.cos(angle) * radiusInner;
        const y1 = Math.sin(angle) * radiusInner;
        const x2 = Math.cos(angle) * radiusOuter;
        const y2 = Math.sin(angle) * radiusOuter;
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.18)';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.restore();
      
      // Inner Terracotta counter-rotation sweep
      ctx.save();
      ctx.translate(tiltX * 0.2, tiltY * 0.2);
      ctx.rotate(dialAngle2);
      ctx.strokeStyle = terracottaColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.5, 0, Math.PI * 2);
      ctx.stroke();
      
      // Nodes on search
      const nodeCount = 3;
      for (let i = 0; i < nodeCount; i++) {
        const angle = dialAngle2 + (i * Math.PI * 2 / nodeCount);
        const x = Math.cos(angle) * baseRadius * 0.5;
        const y = Math.sin(angle) * baseRadius * 0.5;
        ctx.fillStyle = '#cc6a51';
        ctx.shadowColor = '#cc6a51';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.restore();
      
      ctx.restore();
      
      // Loop
      requestAnimationFrame(animate);
    }
    
    // Launch graphics
    animate();
  }

  // --- 4. Interactive Booking Engine Simulator with Real-Time Quotations ---
  const checkinInput = document.getElementById('lux-checkin');
  const checkoutInput = document.getElementById('lux-checkout');
  const poolCheckbox = document.getElementById('add-on-pool');
  const roomSelect = document.getElementById('lux-room');
  const guestsSelect = document.getElementById('lux-guests');
  const calcAmount = document.getElementById('estimate-val');
  const calcBillInfo = document.getElementById('estimate-bill-info');
  const submitBookingBtn = document.getElementById('submit-booking');
  const notificationToast = document.getElementById('toast-notification');
  
  // Set default dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 2); // 2 nights default
  
  if (checkinInput && checkoutInput) {
    checkinInput.value = today.toISOString().split('T')[0];
    checkoutInput.value = tomorrow.toISOString().split('T')[0];
  }

  function recalculateQuote() {
    if (!checkinInput || !checkoutInput || !roomSelect || !guestsSelect || !calcAmount) return;
    
    const checkinDate = new Date(checkinInput.value);
    const checkoutDate = new Date(checkoutInput.value);
    const roomType = roomSelect.value;
    const guests = parseInt(guestsSelect.value) || 1;
    const includePool = poolCheckbox ? poolCheckbox.checked : false;
    
    // Check validation of check-out
    if (checkoutDate <= checkinDate) {
      calcAmount.textContent = "₹0";
      if (calcBillInfo) calcBillInfo.textContent = "Invalid date range selected";
      return;
    }
    
    // Calculate nights count
    const timeDiff = Math.abs(checkoutDate.getTime() - checkinDate.getTime());
    const nightCount = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    // Calculate base rate depending on room type
    let baseRate = 950; // Dorm pod rate
    let roomLabel = "Astral Pod Shared Quarters";
    if (roomType === 'cabin') {
      baseRate = 2800; // Private cabin rate
      roomLabel = "Cosmic Earth Cottage";
    }
    
    let totalStayCost = baseRate * nightCount;
    let poolFee = 0;
    
    // Pool calculation: ₹200 flat fee per guest for pool access
    if (includePool) {
      poolFee = 200 * guests * nightCount;
    }
    
    const grandTotal = totalStayCost + poolFee;
    
    // Update visual selectors
    calcAmount.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
    if (calcBillInfo) {
      let breakdown = `${nightCount} nights × ${guests} traveler${guests > 1 ? 's' : ''}`;
      if (poolFee > 0) {
        breakdown += ` (includes pool maintenance contribution: ₹${poolFee})`;
      }
      calcBillInfo.textContent = breakdown;
    }
  }

  // Bind change handlers
  const interactiveFormControls = [checkinInput, checkoutInput, roomSelect, guestsSelect, poolCheckbox];
  interactiveFormControls.forEach(control => {
    if (control) {
      control.addEventListener('change', recalculateQuote);
      control.addEventListener('input', recalculateQuote);
    }
  });

  // Init calculation
  recalculateQuote();

  // Booking submit response toast
  if (submitBookingBtn && notificationToast) {
    const bookingForm = document.getElementById('booking-hostel-form');
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const checkinDateVal = checkinInput.value;
      const checkoutDateVal = checkoutInput.value;
      const selectedRoom = roomSelect.options[roomSelect.selectedIndex].text;
      const totalCostStr = calcAmount.textContent;
      
      const toastTitle = document.getElementById('toast-title-text');
      const toastBody = document.getElementById('toast-desc-text');
      
      if (toastTitle && toastBody) {
        toastTitle.textContent = "Timeline Reserved";
        toastBody.textContent = `Successfully requested reservation for ${selectedRoom}. Check-in: ${checkininFormat(checkinDateVal)} to ${checkininFormat(checkoutDateVal)}. Quote details: ${totalCostStr}.`;
      }
      
      notificationToast.classList.add('active');
      
      // Auto dismiss
      setTimeout(() => {
        notificationToast.classList.remove('active');
      }, 7000);
    });
  }

  function checkininFormat(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // --- 5. Interactive Testimonials/Voices Carousel ---
  const slides = document.querySelectorAll('.testimonial-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlideIdx = 0;
  let slideTimer;

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      slide.classList.remove('active');
      if (idx === index) {
        slide.classList.add('active');
      }
    });
  }

  function nextSlide() {
    currentSlideIdx = (currentSlideIdx + 1) % slides.length;
    showSlide(currentSlideIdx);
  }

  function prevSlide() {
    currentSlideIdx = (currentSlideIdx - 1 + slides.length) % slides.length;
    showSlide(currentSlideIdx);
  }

  if (slides.length > 0) {
    // Auto loop slide
    slideTimer = setInterval(nextSlide, 8000);
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        clearInterval(slideTimer);
        prevSlide();
        slideTimer = setInterval(nextSlide, 8000);
      });

      nextBtn.addEventListener('click', () => {
        clearInterval(slideTimer);
        nextSlide();
        slideTimer = setInterval(nextSlide, 8000);
      });
    }
  }

  // --- 6. Lightbox Gallery Controller ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal-id');
  const lightboxImg = document.getElementById('lightbox-large-img');
  const lightboxCaption = document.getElementById('lightbox-caption-text-id');
  const lightboxClose = document.getElementById('lightbox-close-btn-id');

  if (galleryItems && lightboxModal && lightboxImg && lightboxClose) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imageElement = item.querySelector('.gallery-img');
        const titleText = item.getAttribute('data-title') || "Time Traveller Spaces";
        
        if (imageElement) {
          lightboxImg.src = imageElement.src;
          if (lightboxCaption) lightboxCaption.textContent = titleText;
          lightboxModal.classList.add('active');
        }
      });
    });

    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });

    // Close on envelope click
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });

    // Close on esc key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // --- 7. Elegant Scroll Reveal Animations ---
  const sectionsToReveal = document.querySelectorAll('.reveal-group');
  
  function inspectReveal() {
    const triggerBottom = window.innerHeight * 0.85;
    
    sectionsToReveal.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        section.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', inspectReveal);
  // Initial check on load
  inspectReveal();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
