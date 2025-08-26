// Cybersecurity Testimonials Carousel (Reused from index.html)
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

// Security Shield Animation
class SecurityShieldAnimation {
  constructor() {
    this.shield = document.querySelector(".shield-svg")
    this.networkLines = document.querySelectorAll(".network-lines line")
    this.dataPoints = document.querySelectorAll(".data-points circle")
    this.lockIcon = document.querySelector(".lock-icon")

    if (this.shield) {
      this.init()
    }
  }

  init() {
    this.animateNetworkLines()
    this.animateDataPoints()
    this.animateLockIcon()
  }

  animateNetworkLines() {
    this.networkLines.forEach((line, index) => {
      line.style.animation = `pulse 2s ease-in-out infinite`
      line.style.animationDelay = `${index * 0.3}s`
    })
  }

  animateDataPoints() {
    this.dataPoints.forEach((point, index) => {
      point.style.animation = `nodePulse 3s ease-in-out infinite`
      point.style.animationDelay = `${index * 0.5}s`
    })
  }

  animateLockIcon() {
    if (this.lockIcon) {
      this.lockIcon.style.animation = `lockPulse 4s ease-in-out infinite`
    }
  }
}

// Binary Rain Effect
class BinaryRainEffect {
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

    const heroSection = document.querySelector(".cybersecurity-hero")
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

    for (let i = 0; i < this.columns; i++) {
      this.drops[i] = 1
    }
  }

  animate() {
    this.ctx.fillStyle = "rgba(0, 20, 40, 0.05)"
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    this.ctx.fillStyle = "#00ccff"
    this.ctx.font = "15px monospace"

    for (let i = 0; i < this.drops.length; i++) {
      const text = Math.random() > 0.5 ? "1" : "0"
      this.ctx.fillText(text, i * 20, this.drops[i] * 20)

      if (this.drops[i] * 20 > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0
      }

      this.drops[i]++
    }

    requestAnimationFrame(() => this.animate())
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new TestimonialsCarousel()
  new SecurityShieldAnimation()
  new BinaryRainEffect()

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
  document.querySelectorAll(".risk-block, .incident-block, .service-block").forEach((el) => {
    observer.observe(el)
  })

  // Info button interactions
  document.querySelectorAll(".info-button").forEach((button) => {
    button.addEventListener("click", function () {
      // Add click animation
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = "scale(1)"
      }, 150)

      // You can add actual functionality here
      console.log("More information requested")
    })
  })
})
