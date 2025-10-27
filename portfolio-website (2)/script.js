// Theme Toggle
const themeBtn = document.getElementById("themeBtn")
const htmlElement = document.documentElement

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light"
if (currentTheme === "dark") {
  document.body.classList.add("dark-mode")
  themeBtn.textContent = "☀️"
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode")
  const isDarkMode = document.body.classList.contains("dark-mode")
  localStorage.setItem("theme", isDarkMode ? "dark" : "light")
  themeBtn.textContent = isDarkMode ? "☀️" : "🌙"
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
const successMessage = document.getElementById("successMessage")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form values
  const formData = new FormData(contactForm)
  const name = contactForm.querySelector('input[type="text"]').value
  const email = contactForm.querySelector('input[type="email"]').value
  const phone = contactForm.querySelector('input[type="tel"]').value
  const message = contactForm.querySelector("textarea").value

  // Validate form
  if (!name || !email || !message) {
    alert("Please fill in all required fields")
    return
  }

  // Show success message
  successMessage.style.display = "block"
  contactForm.style.display = "none"

  // Reset form
  contactForm.reset()

  // Hide success message after 5 seconds and show form again
  setTimeout(() => {
    successMessage.style.display = "none"
    contactForm.style.display = "flex"
  }, 5000)

  console.log("Form submitted:", { name, email, phone, message })
})

// Parallax Effect on Scroll
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  if (hero) {
    hero.style.backgroundPosition = `0% ${scrolled * 0.5}px`
  }
})

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe project cards and skill tags
document.querySelectorAll(".project-card, .skill-tag, .about-content").forEach((el) => {
  el.style.opacity = "0"
  observer.observe(el)
})

// Interactive Gradient Background on Mouse Move
const gradientBg = document.querySelector(".gradient-bg")
if (gradientBg) {
  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 100
    const y = (e.clientY / window.innerHeight) * 100
    gradientBg.style.backgroundPosition = `${x}% ${y}%`
  })
}

// Add hover effect to project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })
  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.15)"
  } else {
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
  }
})

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // Close any open modals or overlays if needed
  }
})

console.log("Portfolio website loaded successfully!")
