// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle")
const mobileMenu = document.querySelector(".mobile-menu")
const mobileClose = document.querySelector(".mobile-close")

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.add("active")
})

mobileClose.addEventListener("click", () => {
  mobileMenu.classList.remove("active")
})

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target) && !mobileClose.contains(e.target)) {
    mobileMenu.classList.remove("active")
  }
})

// Search Overlay Toggle
const searchBtn = document.querySelector(".search-btn")
const searchOverlay = document.querySelector(".search-overlay")
const searchClose = document.querySelector(".search-close")

searchBtn.addEventListener("click", () => {
  searchOverlay.classList.add("active")
  document.querySelector(".search-input").focus()
})

searchClose.addEventListener("click", () => {
  searchOverlay.classList.remove("active")
})

searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.remove("active")
  }
})

// Escape key to close search and mobile menu
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchOverlay.classList.remove("active")
    mobileMenu.classList.remove("active")
  }
})

// Header Scroll Effect
const header = document.querySelector(".header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.1)"
  } else {
    header.style.boxShadow = "none"
  }

  lastScroll = currentScroll
})

// Category Tabs Filter
const tabBtns = document.querySelectorAll(".tab-btn")
const productCards = document.querySelectorAll(".product-card")

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    tabBtns.forEach((b) => b.classList.remove("active"))
    // Add active class to clicked button
    btn.classList.add("active")

    const category = btn.dataset.category

    // Filter products with animation
    productCards.forEach((card) => {
      card.style.animation = "fadeOut 0.3s ease"

      setTimeout(() => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block"
          card.style.animation = "fadeIn 0.5s ease"
        } else {
          card.style.display = "none"
        }
      }, 300)
    })
  })
})

// Wishlist Toggle
const wishlistBtns = document.querySelectorAll(".wishlist-btn")

wishlistBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault()
    e.stopPropagation()

    btn.classList.toggle("active")
  })
})

// Product Card Click Animation
productCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (!e.target.closest(".wishlist-btn")) {
      console.log("[v0] Product clicked")
    }
  })
})

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Add scroll animations to sections
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section)
})

// Product Cards Stagger Animation
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll(".product-card, .category-card, .gift-card, .testimonial-card")
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.style.opacity = "0"
          card.style.transform = "translateY(20px)"
          setTimeout(() => {
            card.style.transition = "all 0.5s ease"
            card.style.opacity = "1"
            card.style.transform = "translateY(0)"
          }, 50)
        }, index * 100)
      })
      staggerObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".products-grid, .categories-grid, .gifts-grid, .testimonials-grid").forEach((grid) => {
  staggerObserver.observe(grid)
})

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && href !== "#bestsellers") {
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})

// Add parallax effect to hero image
window.addEventListener("scroll", () => {
  const heroImage = document.querySelector(".hero-image")
  if (heroImage) {
    const scrolled = window.pageYOffset
    heroImage.style.transform = `translateY(${scrolled * 0.3}px)`
  }
})

// Add CSS animations
const style = document.createElement("style")
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
    
    @keyframes bounce {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.3);
        }
    }
    
    @keyframes ripple {
        to {
            width: 500px;
            height: 500px;
            opacity: 0;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`
document.head.appendChild(style)

// Lazy Loading for Images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.style.transition = "opacity 0.5s ease"
        img.style.opacity = "1"
        imageObserver.unobserve(img)
      }
    })
  })

  document.querySelectorAll("img").forEach((img) => {
    imageObserver.observe(img)
  })
}

// Add hover effect to buttons
document.querySelectorAll(".btn-primary, .btn-secondary").forEach((btn) => {
  btn.addEventListener("mouseenter", function (e) {
    const x = e.pageX - this.offsetLeft
    const y = e.pageY - this.offsetTop

    const ripple = document.createElement("span")
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"

    this.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  })
})

// Initialize animations on page load
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

console.log("[v0] Kilangi Jewellery homepage loaded successfully!")
