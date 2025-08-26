// Fintech Testimonials Carousel
class FintechTestimonialsCarousel {
  constructor() {
    this.currentSlide = 0
    this.totalSlides = 5
    this.slides = document.querySelectorAll("#fintechCarouselTrack .testimonial-slide")
    this.nextBtn = document.getElementById("fintechNextBtn")
    this.prevBtn = document.getElementById("fintechPrevBtn")
    this.currentSlideSpan = document.getElementById("fintechCurrentSlide")
    this.totalSlidesSpan = document.getElementById("fintechTotalSlides")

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

// Chart Animation
class GrowthChartAnimation {
  constructor() {
    this.chart = document.querySelector(".growth-chart")
    this.bars = document.querySelectorAll(".chart-bars rect")
    this.trendLine = document.querySelector(".trend-line polyline")
    this.dataPoints = document.querySelectorAll(".trend-line circle")

    if (this.chart) {
      this.init()
    }
  }

  init() {
    this.animateBars()
    this.animateTrendLine()
    this.animateDataPoints()
  }

  animateBars() {
    this.bars.forEach((bar, index) => {
      const originalHeight = bar.getAttribute("height")
      const originalY = bar.getAttribute("y")

      // Start from bottom
      bar.setAttribute("height", "0")
      bar.setAttribute("y", "180")

      setTimeout(() => {
        bar.style.transition = "all 0.8s ease-out"
        bar.setAttribute("height", originalHeight)
        bar.setAttribute("y", originalY)
      }, index * 100)
    })
  }

  animateTrendLine() {
    if (this.trendLine) {
      const pathLength = this.trendLine.getTotalLength()
      this.trendLine.style.strokeDasharray = pathLength
      this.trendLine.style.strokeDashoffset = pathLength

      setTimeout(() => {
        this.trendLine.style.transition = "stroke-dashoffset 2s ease-in-out"
        this.trendLine.style.strokeDashoffset = "0"
      }, 500)
    }
  }

  animateDataPoints() {
    this.dataPoints.forEach((point, index) => {
      point.style.opacity = "0"
      point.style.transform = "scale(0)"

      setTimeout(
        () => {
          point.style.transition = "all 0.4s ease-out"
          point.style.opacity = "1"
          point.style.transform = "scale(1)"
        },
        800 + index * 100,
      )
    })
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new FintechTestimonialsCarousel()
  new GrowthChartAnimation()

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

        // Trigger chart animation when it comes into view
        if (entry.target.classList.contains("chart-section")) {
          new GrowthChartAnimation()
        }
      }
    })
  }, observerOptions)

  // Observe elements for animation
  document.querySelectorAll(".service-item, .benefits-column, .chart-section").forEach((el) => {
    observer.observe(el)
  })
})
