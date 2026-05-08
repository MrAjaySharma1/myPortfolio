document.addEventListener("DOMContentLoaded", () => {
  // Register GSAP Plugins
  gsap.registerPlugin(ScrollTrigger);

  /* ===============================
     1. CUSTOM CURSOR
  =============================== */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");

  window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with a slight delay
    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
  });

  // Hide cursor on mouse leave
  document.addEventListener("mouseleave", () => {
    cursorDot.style.opacity = "0";
    cursorOutline.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    cursorDot.style.opacity = "1";
    cursorOutline.style.opacity = "1";
  });

  /* ===============================
     2. NAVIGATION & MOBILE MENU
  =============================== */
  const header = document.getElementById("main-header");
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Header scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile toggle
  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    mobileToggle.classList.toggle("active");
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      mobileToggle.classList.remove("active");
    });
  });

  /* ===============================
     3. GSAP ANIMATIONS
  =============================== */
  
  // Hero Section Animations
  const heroTl = gsap.timeline();
  heroTl.to(".fade-in", {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power4.out"
  });

  // Section Revelations
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out"
    });
  });

  // Special animation for project items
  const projectItems = document.querySelectorAll(".project-item");
  projectItems.forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 90%"
      },
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      delay: index * 0.1,
      ease: "back.out(1.7)"
    });
  });

  /* ===============================
     4. CONTACT FORM LOGIC
  =============================== */
  const contactForm = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Simulate form submission
      const submitBtn = contactForm.querySelector("button");
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = "<span>Sending...</span>";

      setTimeout(() => {
        submitBtn.innerHTML = "<span>Sent!</span>";
        successMessage.style.display = "block";
        contactForm.reset();
        
        setTimeout(() => {
          successMessage.style.display = "none";
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }, 5000);
      }, 1500);
    });
  }

  /* ===============================
     5. SMOOTH SCROLLING (ENHANCEMENT)
  =============================== */
  // Modern browsers already handle scroll-behavior: smooth, 
  // but we can add GSAP for even smoother control if needed.
  // Currently sticking to native for simplicity.

  /* ===============================
     6. AI CHATBOT LOGIC
  =============================== */
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotWindow = document.getElementById("chatbot-window");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatbotForm = document.getElementById("chatbot-form");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotMessages = document.getElementById("chatbot-messages");

  // Toggle Window
  chatbotToggle.addEventListener("click", () => {
    chatbotWindow.classList.add("active");
  });

  chatbotClose.addEventListener("click", () => {
    chatbotWindow.classList.remove("active");
  });

  // Simulated AI Knowledge Base
  const aiKnowledge = {
    skills: "Ajay is a Full Stack Developer proficient in React.js, Node.js, Express, and MongoDB. He also knows C++ and Git.",
    projects: "Some of Ajay's key projects include Foodi (a delivery app), ShenCare (a wellness platform), and this very portfolio!",
    education: "Ajay is currently pursuing an MCA at GL Bajaj Institute (2025-2027). He previously completed his BCA at Kalinga University with 8.14 CGPA.",
    contact: "You can reach Ajay via email at Ajsharma0988@gmail.com or call him at +91 96695 00987.",
    greeting: "Hello! How can I help you learn more about Ajay today?",
    default: "I'm not sure about that, but I can tell you about Ajay's skills, projects, or education. Just ask!"
  };

  function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.textContent = text;
    chatbotMessages.appendChild(msgDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function showTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.classList.add("typing-indicator", "bot");
    indicator.id = "typing-indicator";
    indicator.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
    chatbotMessages.appendChild(indicator);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    return indicator;
  }

  function handleChat(text) {
    const userMsg = text.trim().toLowerCase();
    if (!userMsg) return;

    addMessage(text, "user");
    
    const indicator = showTypingIndicator();

    // Simulate AI thinking delay
    setTimeout(() => {
      indicator.remove();
      
      let response = aiKnowledge.default;
      if (userMsg.includes("skill")) response = aiKnowledge.skills;
      else if (userMsg.includes("project")) response = aiKnowledge.projects;
      else if (userMsg.includes("education") || userMsg.includes("college") || userMsg.includes("study")) response = aiKnowledge.education;
      else if (userMsg.includes("contact") || userMsg.includes("email") || userMsg.includes("phone")) response = aiKnowledge.contact;
      else if (userMsg.includes("hi") || userMsg.includes("hello")) response = aiKnowledge.greeting;

      addMessage(response, "bot");
    }, 1500);
  }

  chatbotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatbotInput.value;
    chatbotInput.value = "";
    handleChat(text);
  });

  // Handle Suggestion Clicks
  document.querySelectorAll(".suggestion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      handleChat(btn.textContent);
    });
  });

});