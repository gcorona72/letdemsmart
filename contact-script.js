// Contact Form Handler
class ContactForm {
  constructor() {
    this.form = document.getElementById("contactForm")
    this.init()
  }

  init() {
    if (this.form) {
      this.form.addEventListener("submit", (e) => this.handleSubmit(e))
    }

    // Add input validation
    this.addInputValidation()
  }

  handleSubmit(e) {
    e.preventDefault()

    const formData = new FormData(this.form)
    const data = Object.fromEntries(formData)

    // Basic validation
    if (this.validateForm(data)) {
      this.submitForm(data)
    }
  }

  validateForm(data) {
    const { name, apellidos, email, telefono } = data

    if (!name.trim() || !apellidos.trim() || !email.trim() || !telefono.trim()) {
      this.showMessage("Por favor, completa todos los campos.", "error")
      return false
    }

    if (!this.isValidEmail(email)) {
      this.showMessage("Por favor, introduce un email válido.", "error")
      return false
    }

    return true
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  async submitForm(data) {
    const submitBtn = this.form.querySelector(".form-submit-btn")
    const originalText = submitBtn.textContent

    // Show loading state
    submitBtn.textContent = "Enviando..."
    submitBtn.disabled = true

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Success
      this.showMessage("¡Mensaje enviado correctamente! Te contactaremos pronto.", "success")
      this.form.reset()
    } catch (error) {
      this.showMessage("Error al enviar el mensaje. Por favor, inténtalo de nuevo.", "error")
    } finally {
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    }
  }

  showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector(".form-message")
    if (existingMessage) {
      existingMessage.remove()
    }

    // Create message element
    const messageEl = document.createElement("div")
    messageEl.className = `form-message form-message-${type}`
    messageEl.textContent = message

    // Insert message
    this.form.insertBefore(messageEl, this.form.firstChild)

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (messageEl.parentNode) {
        messageEl.remove()
      }
    }, 5000)
  }

  addInputValidation() {
    const inputs = this.form.querySelectorAll(".form-input")

    inputs.forEach((input) => {
      input.addEventListener("blur", () => this.validateInput(input))
      input.addEventListener("input", () => this.clearInputError(input))
    })
  }

  validateInput(input) {
    const value = input.value.trim()
    const type = input.type

    this.clearInputError(input)

    if (!value) {
      this.showInputError(input, "Este campo es obligatorio")
      return false
    }

    if (type === "email" && !this.isValidEmail(value)) {
      this.showInputError(input, "Email no válido")
      return false
    }

    return true
  }

  showInputError(input, message) {
    input.classList.add("form-input-error")

    const errorEl = document.createElement("span")
    errorEl.className = "form-input-error-message"
    errorEl.textContent = message

    input.parentNode.appendChild(errorEl)
  }

  clearInputError(input) {
    input.classList.remove("form-input-error")

    const errorMessage = input.parentNode.querySelector(".form-input-error-message")
    if (errorMessage) {
      errorMessage.remove()
    }
  }
}

// Initialize contact form when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ContactForm()

  // Add smooth scrolling for navigation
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
})
