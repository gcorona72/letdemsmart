// Data IA Testimonials Carousel
class DataIaTestimonialsCarousel {
  constructor() {
    this.currentSlide = 0
    this.totalSlides = 5
    this.slides = document.querySelectorAll("#dataIaCarouselTrack .testimonial-slide")
    this.nextBtn = document.getElementById("dataIaNextBtn")
    this.prevBtn = document.getElementById("dataIaPrevBtn")
    this.currentSlideSpan = document.getElementById("dataIaCurrentSlide")
    this.totalSlidesSpan = document.getElementById("dataIaTotalSlides")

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

// Neural Network Animation
class NeuralNetworkAnimation {
  constructor() {
    this.svg = document.querySelector(".network-svg")
    this.connections = document.querySelectorAll(".connections line")
    this.nodes = document.querySelectorAll(".nodes circle")

    if (this.svg) {
      this.init()
    }
  }

  init() {
    this.animateConnections()
    this.animateNodes()
  }

  animateConnections() {
    this.connections.forEach((line, index) => {
      setTimeout(() => {
        line.style.animation = `pulse 2s ease-in-out infinite`
        line.style.animationDelay = `${index * 0.1}s`
      }, index * 100)
    })
  }

  animateNodes() {
    this.nodes.forEach((node, index) => {
      setTimeout(() => {
        node.style.animation = `nodePulse 3s ease-in-out infinite`
        node.style.animationDelay = `${index * 0.2}s`
      }, index * 150)
    })
  }
}

// Governance Carousel
class GovernanceCarousel {
  constructor() {
    this.currentSlide = 0
    this.totalSlides = 4
    this.slides = document.querySelectorAll("#governanceCarouselTrack .governance-slide")
    this.autoPlayInterval = null

    this.init()
  }

  init() {
    if (!this.slides.length) return

    // Set initial state
    this.showSlide(0)

    // Start auto-play carousel
    this.startAutoPlay()

    // Pause auto-play on hover
    const carouselContainer = document.querySelector(".governance-carousel-container")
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
  }

  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.totalSlides
    this.showSlide(nextIndex)
  }

  startAutoPlay() {
    this.pauseAutoPlay() // Clear any existing interval
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide()
    }, 4000) // Change slide every 4 seconds
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval)
      this.autoPlayInterval = null
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new DataIaTestimonialsCarousel()
  new NeuralNetworkAnimation()
  new GovernanceCarousel() // Add this line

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
  document.querySelectorAll(".benefit-item, .hero-card, .strategy-section").forEach((el) => {
    observer.observe(el)
  })
})
