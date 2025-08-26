// Development Testimonials Carousel (Reused from index.html)
class TestimonialsCarousel {
  constructor() {
    this.currentSlide = 0
    this.totalSlides = 5
    this.slides = document.querySelectorAll(".testimonial-slide")
    this.nextBtn = document.getElementById("nextBtn")
    this.prevBtn = document.getElementById("prevBtn")
    this.currentSlideSpan = document.getElementById("currentSlide")
    this.totalSlidesSpan = document.getElementById("totalSlides")

    this.init()
  }

  init() {
    if (!this.slides.length) return

    // Set initial state
    this.updateSlideCounter()
    this.showSlide(0)

    // Add event listeners
    this.nextBtn?.addEventListener("click", () => this.nextSlide())
    this.prevBtn?.addEventListener("click", () => this.prevSlide())

    // Auto-play carousel (optional)
    this.startAutoPlay()

    // Pause auto-play on hover
    const carouselContainer = document.querySelector(".carousel-container")
    carouselContainer?.addEventListener("mouseenter", () => this.pauseAutoPlay())
    carouselContainer?.addEventListener("mouseleave", () => this.startAutoPlay())
  }

  showSlide(index) {
    this.slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev")

      if (i === index) {
        slide.classList.add("active")
      } else if (i < index) {
        slide.classList.add("prev")
      }
    })

    this.currentSlide = index
    this.updateSlideCounter()
  }

  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.totalSlides
    this.showSlide(nextIndex)
  }

  prevSlide() {
    const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides
    this.showSlide(prevIndex)
  }

  updateSlideCounter() {
    if (this.currentSlideSpan) {
      this.currentSlideSpan.textContent = this.currentSlide + 1
    }
    if (this.totalSlidesSpan) {
      this.totalSlidesSpan.textContent = this.totalSlides
    }
  }

  startAutoPlay() {
    this.pauseAutoPlay() // Clear any existing interval
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide()
    }, 5000) // Change slide every 5 seconds
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval)
      this.autoPlayInterval = null
    }
  }
}

// Digital Visualization Animation
class DigitalVisualizationAnimation {
  constructor() {
    this.digitalElements = document.querySelector(".digital-elements")
    this.circles = document.querySelectorAll(".digital-circle")
    this.connectionLines = document.querySelectorAll(".connection-line")
    this.dataPoints = document.querySelectorAll(".data-point")

    if (this.digitalElements) {
      this.init()
    }
  }

  init() {
    this.animateCircles()
    this.animateConnectionLines()
    this.animateDataPoints()
    this.startContinuousAnimation()
  }

  animateCircles() {
    this.circles.forEach((circle, index) => {
      circle.style.animation = `digitalPulse 3s ease-in-out infinite`
      circle.style.animationDelay = `${index * 0.5}s`

      // Add number animation
      const number = circle.getAttribute("data-number")
      if (number) {
        circle.textContent = number
        circle.style.animation += `, numberGlow 2s ease-in-out infinite`
      }
    })
  }

  animateConnectionLines() {
    this.connectionLines.forEach((line, index) => {
      line.style.animation = `lineFlow 4s ease-in-out infinite`
      line.style.animationDelay = `${index * 0.8}s`
    })
  }

  animateDataPoints() {
    this.dataPoints.forEach((point, index) => {
      point.style.animation = `pointPulse 2s ease-in-out infinite`
      point.style.animationDelay = `${index * 0.3}s`
    })
  }

  startContinuousAnimation() {
    // Add floating animation to the entire container
    if (this.digitalElements) {
      this.digitalElements.style.animation = `float 6s ease-in-out infinite`
    }
  }
}

// Code Rain Effect
class CodeRainEffect {
  constructor() {
    this.canvas = document.createElement("canvas")
    this.ctx = this.canvas.getContext("2d")
    this.canvas.style.position = "absolute"
    this.canvas.style.top = "0"
    this.canvas.style.left = "0"
    this.canvas.style.width = "100%"
    this.canvas.style.height = "100%"
    this.canvas.style.pointerEvents = "none"
    this.canvas.style.opacity = "0.1"
    this.canvas.style.zIndex = "1"

    const heroSection = document.querySelector(".development-hero")
    if (heroSection) {
      heroSection.style.position = "relative"
      heroSection.appendChild(this.canvas)
      this.init()
      this.animate()
    }
  }

  init() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight

    this.columns = Math.floor(this.canvas.width / 20)
    this.drops = []
    this.characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>{}[]();"

    for (let i = 0; i < this.columns; i++) {
      this.drops[i] = 1
    }
  }

  animate() {
    this.ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    this.ctx.fillStyle = "#00ff88"
    this.ctx.font = "15px monospace"

    for (let i = 0; i < this.drops.length; i++) {
      const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length))
      this.ctx.fillText(text, i * 20, this.drops[i] * 20)

      if (this.drops[i] * 20 > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0
      }

      this.drops[i]++
    }

    requestAnimationFrame(() => this.animate())
  }
}

// Service Card Interactions
class ServiceCardInteractions {
  constructor() {
    this.serviceCards = document.querySelectorAll(".service-card")
    this.serviceButtons = document.querySelectorAll(".service-button")

    this.init()
  }

  init() {
    this.addCardHoverEffects()
    this.addButtonInteractions()
  }

  addCardHoverEffects() {
    this.serviceCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.02)"
        card.style.boxShadow = "0 20px 40px rgba(0, 100, 255, 0.2)"
      })

      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)"
        card.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)"
      })
    })
  }

  addButtonInteractions() {
    this.serviceButtons.forEach((button) => {
      button.addEventListener("click", function (e) {
        e.preventDefault()

        // Add ripple effect
        const ripple = document.createElement("span")
        ripple.classList.add("ripple")
        this.appendChild(ripple)

        const rect = this.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height)
        const x = e.clientX - rect.left - size / 2
        const y = e.clientY - rect.top - size / 2

        ripple.style.width = ripple.style.height = size + "px"
        ripple.style.left = x + "px"
        ripple.style.top = y + "px"

        setTimeout(() => {
          ripple.remove()
        }, 600)

        // You can add actual functionality here
        console.log("Service contact requested")
      })
    })
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new TestimonialsCarousel()
  new DigitalVisualizationAnimation()
  new CodeRainEffect()
  new ServiceCardInteractions()

  // Add smooth scrolling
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

  // // Add scroll effect to navigation
  // let lastScrollTop = 0
  // const navbar = document.querySelector(".navbar")

  // window.addEventListener("scroll", () => {
  //   const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  //   if (scrollTop > lastScrollTop && scrollTop > 100) {
  //     navbar.style.transform = "translateY(-100%)"
  //   } else {
  //     navbar.style.transform = "translateY(0)"
  //   }

  //   lastScrollTop = scrollTop
  // })

  // Add intersection observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in")
      }
    })
  }, observerOptions)

  // Observe elements for animation
  document.querySelectorAll(".service-block, .service-card, .digital-elements").forEach((el) => {
    observer.observe(el)
  })

  // Handle window resize for canvas
  window.addEventListener("resize", () => {
    const canvas = document.querySelector("canvas")
    if (canvas) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
  })
})
