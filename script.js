// Animated waves canvas
class WavesAnimation {
  constructor() {
    this.canvas = document.getElementById("wavesCanvas")
    if (!this.canvas) return
    
    this.ctx = this.canvas.getContext("2d")
    this.waves = []
    this.animationId = null

    this.init()
    this.createWaves()
    this.animate()

    window.addEventListener("resize", () => this.handleResize())
  }

  init() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  createWaves() {
    // Create multiple wave layers
    for (let i = 0; i < 3; i++) {
      this.waves.push({
        amplitude: 50 + i * 20,
        frequency: 0.01 + i * 0.005,
        phase: (i * Math.PI) / 3,
        speed: 0.02 + i * 0.01,
        opacity: 0.3 - i * 0.1,
        yOffset: this.canvas.height * 0.4 + i * 50,
      })
    }
  }

  drawWave(wave, time) {
    this.ctx.beginPath()
    this.ctx.strokeStyle = `rgba(74, 158, 255, ${wave.opacity})`
    this.ctx.lineWidth = 2

    const points = []
    for (let x = 0; x <= this.canvas.width; x += 5) {
      const y =
        wave.yOffset +
        Math.sin(x * wave.frequency + time * wave.speed + wave.phase) * wave.amplitude +
        Math.sin(x * wave.frequency * 2 + time * wave.speed * 1.5) * (wave.amplitude * 0.5)
      points.push({ x, y })
    }

    // Draw the main wave line
    this.ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      this.ctx.lineTo(points[i].x, points[i].y)
    }
    this.ctx.stroke()

    // Add flowing lines effect
    this.ctx.beginPath()
    this.ctx.strokeStyle = `rgba(74, 158, 255, ${wave.opacity * 0.5})`
    this.ctx.lineWidth = 1

    for (let i = 0; i < points.length - 1; i += 20) {
      const startPoint = points[i]
      const endPoint = points[Math.min(i + 15, points.length - 1)]

      this.ctx.moveTo(startPoint.x, startPoint.y)
      this.ctx.lineTo(endPoint.x, endPoint.y - 20)
    }
    this.ctx.stroke()
  }

  animate() {
    const time = Date.now() * 0.001

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw gradient background
    const gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height)
    gradient.addColorStop(0, "rgba(26, 26, 46, 0.1)")
    gradient.addColorStop(0.5, "rgba(74, 158, 255, 0.05)")
    gradient.addColorStop(1, "rgba(22, 33, 62, 0.1)")

    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw waves
    this.waves.forEach((wave) => this.drawWave(wave, time))

    // Add particle effects
    this.drawParticles(time)

    this.animationId = requestAnimationFrame(() => this.animate())
  }

  drawParticles(time) {
    this.ctx.fillStyle = "rgba(74, 158, 255, 0.6)"

    for (let i = 0; i < 20; i++) {
      const x = (time * 50 + i * 100) % (this.canvas.width + 100)
      const y = this.canvas.height * 0.4 + Math.sin(time + i) * 100
      const size = Math.sin(time * 2 + i) * 2 + 2

      this.ctx.beginPath()
      this.ctx.arc(x, y, size, 0, Math.PI * 2)
      this.ctx.fill()
    }
  }

  handleResize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  }
}

// Earth Globe Animation with realistic textures
class EarthGlobeAnimation {
  constructor() {
    this.canvas = document.getElementById("wavesCanvas")
    if (!this.canvas) return

    this.ctx = this.canvas.getContext("2d")
    this.animationId = null
    this.rotation = 0
    this.connections = []
    this.stars = []
    this.earthRadius = 0
    this.earthCenterX = 0
    this.earthCenterY = 0
    this.earthTexture = null
    this.earthTexture2 = null
    this.texturesLoaded = 0
    this.texturesReady = false
    this.networkNodes = []
    this.pulsingConnections = []
    this.isInitialized = false

    // Enhanced locations for major cities/regions with more realistic coordinates
    this.locations = [
      { name: "New York", lon: -74, lat: 40.7, importance: 0.9 },
      { name: "London", lon: -0.1, lat: 51.5, importance: 1.0 },
      { name: "Tokyo", lon: 139.7, lat: 35.7, importance: 0.95 },
      { name: "Sydney", lon: 151.2, lat: -33.9, importance: 0.7 },
      { name: "São Paulo", lon: -46.6, lat: -23.5, importance: 0.8 },
      { name: "Dubai", lon: 55.3, lat: 25.3, importance: 0.85 },
      { name: "Singapore", lon: 103.8, lat: 1.4, importance: 0.9 },
      { name: "Cape Town", lon: 18.4, lat: -33.9, importance: 0.6 },
      { name: "Moscow", lon: 37.6, lat: 55.8, importance: 0.8 },
      { name: "Los Angeles", lon: -118.2, lat: 34.1, importance: 0.85 },
      { name: "Mumbai", lon: 72.9, lat: 19.1, importance: 0.8 },
      { name: "Berlin", lon: 13.4, lat: 52.5, importance: 0.75 },
      { name: "Mexico City", lon: -99.1, lat: 19.4, importance: 0.7 },
      { name: "Madrid", lon: -3.7, lat: 40.4, importance: 0.7 },
      { name: "Buenos Aires", lon: -58.4, lat: -34.6, importance: 0.65 },
      { name: "Shanghai", lon: 121.5, lat: 31.2, importance: 0.9 },
      { name: "Hong Kong", lon: 114.2, lat: 22.3, importance: 0.85 },
      { name: "Paris", lon: 2.3, lat: 48.9, importance: 0.9 },
      { name: "Frankfurt", lon: 8.7, lat: 50.1, importance: 0.8 },
      { name: "Seoul", lon: 126.9, lat: 37.6, importance: 0.85 },
    ]

    this.init()
    this.loadTextures()
    this.createStars()
    this.createNetworkNodes()
    
    window.addEventListener("resize", () => this.handleResize())
  }

  init() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight

    // Calculate earth size and position - Moved slightly more right while keeping same size
    const minDimension = Math.min(this.canvas.width, this.canvas.height)
    this.earthRadius = minDimension * 0.4 // Keep same large size
    this.earthCenterX = this.canvas.width * 0.95 // Moved more to the right (from 0.9 to 0.95)
    this.earthCenterY = this.canvas.height * 0.5 // Centered vertically
    
    this.isInitialized = true
  }

  loadTextures() {
    // Load first earth texture
    this.earthTexture = new Image()
    this.earthTexture.crossOrigin = "anonymous"
    this.earthTexture.onload = () => {
      this.texturesLoaded++
      this.checkTexturesReady()
    }
    this.earthTexture.onerror = () => {
      console.warn('Earth texture 1 failed to load, using fallback')
      this.texturesLoaded++
      this.checkTexturesReady()
    }
    this.earthTexture.src = "public/images/earth-texture-1.jpg"

    // Load second earth texture
    this.earthTexture2 = new Image()
    this.earthTexture2.crossOrigin = "anonymous"
    this.earthTexture2.onload = () => {
      this.texturesLoaded++
      this.checkTexturesReady()
    }
    this.earthTexture2.onerror = () => {
      console.warn('Earth texture 2 failed to load, using fallback')
      this.texturesLoaded++
      this.checkTexturesReady()
    }
    this.earthTexture2.src = "public/images/earth-texture-2.jpg"
  }

  checkTexturesReady() {
    if (this.texturesLoaded >= 2) {
      this.texturesReady = true
      this.createConnections()
      if (!this.animationId) {
        this.animate()
      }
    }
  }

  // Convert longitude and latitude to x,y coordinates on the sphere
  lonLatToPoint(lon, lat, radius, rotation) {
    // Convert to radians
    const lonRad = ((lon + rotation) * Math.PI) / 180
    const latRad = (lat * Math.PI) / 180

    // Calculate 3D coordinates
    const x = radius * Math.cos(latRad) * Math.sin(lonRad)
    const y = radius * Math.sin(latRad)
    const z = radius * Math.cos(latRad) * Math.cos(lonRad)

    // Only return points on the visible side of the globe
    if (z < 0) return null

    // Project 3D coordinates to 2D
    return {
      x: this.earthCenterX + x,
      y: this.earthCenterY - y,
      z: z, // Keep z for depth sorting
      visibility: Math.max(0, z / radius), // 0 to 1 visibility based on angle
    }
  }

  createConnections() {
    if (!this.isInitialized) return
    
    this.connections = []
    this.pulsingConnections = []

    // Create connections between locations based on importance
    for (let i = 0; i < this.locations.length; i++) {
      for (let j = i + 1; j < this.locations.length; j++) {
        const loc1 = this.locations[i]
        const loc2 = this.locations[j]

        // Higher chance of connection for more important cities
        const connectionProbability = (loc1.importance + loc2.importance) / 2

        if (Math.random() > 1 - connectionProbability * 0.3) {
          this.connections.push({
            from: loc1,
            to: loc2,
            progress: Math.random(),
            speed: 0.005 + Math.random() * 0.01,
            active: Math.random() > 0.4,
            color: `rgba(100, 200, 255, ${0.4 + Math.random() * 0.6})`,
            width: 0.5 + Math.random() * 1.0,
            importance: (loc1.importance + loc2.importance) / 2,
          })
        }
      }
    }

    // Create some special pulsing connections for major routes
    const majorRoutes = [
      { from: this.locations[0], to: this.locations[1] }, // NY to London
      { from: this.locations[1], to: this.locations[2] }, // London to Tokyo
      { from: this.locations[2], to: this.locations[6] }, // Tokyo to Singapore
      { from: this.locations[1], to: this.locations[17] }, // London to Paris
      { from: this.locations[0], to: this.locations[9] }, // NY to LA
    ]

    for (const route of majorRoutes) {
      this.pulsingConnections.push({
        from: route.from,
        to: route.to,
        pulse: 0,
        pulseSpeed: 0.03 + Math.random() * 0.02,
        color: `rgba(255, 255, 255, 0.9)`,
        width: 1.5,
      })
    }
  }

  createStars() {
    this.stars = []
    const starCount = Math.floor((this.canvas.width * this.canvas.height) / 3000)

    for (let i = 0; i < starCount; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 1.5 + 0.5,
        opacity: 0.2 + Math.random() * 0.8,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.01 + Math.random() * 0.02,
      })
    }
  }

  createNetworkNodes() {
    this.networkNodes = []

    // Create a network of nodes around the globe for the geometric pattern
    for (let lat = -60; lat <= 60; lat += 20) {
      for (let lon = -180; lon < 180; lon += 30) {
        this.networkNodes.push({
          lon: lon + (Math.random() - 0.5) * 15,
          lat: lat + (Math.random() - 0.5) * 10,
          intensity: Math.random(),
          pulsePhase: Math.random() * Math.PI * 2,
        })
      }
    }
  }

  drawStars(time) {
    for (const star of this.stars) {
      // Calculate distance from Earth for depth effect
      const distanceFromEarth = Math.sqrt(
        Math.pow(star.x - this.earthCenterX, 2) + 
        Math.pow(star.y - this.earthCenterY, 2)
      )
      const earthInfluence = Math.max(0, 1 - distanceFromEarth / (this.earthRadius * 2))
      
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkle) * 0.4 + 0.6
      const adjustedOpacity = star.opacity * (1 - earthInfluence * 0.3) // Dim near Earth
      
      this.ctx.fillStyle = `rgba(255, 255, 255, ${adjustedOpacity * twinkle})`
      this.ctx.beginPath()
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
      this.ctx.fill()

      // Add glow for brighter stars with color variation
      if (star.size > 1.2) {
        this.ctx.beginPath()
        this.ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2)
        
        // Slight blue tint for stars near Earth
        const blueInfluence = earthInfluence * 100
        this.ctx.fillStyle = `rgba(${255 - blueInfluence}, ${255 - blueInfluence * 0.5}, 255, ${adjustedOpacity * twinkle * 0.1})`
        this.ctx.fill()
      }
    }
  }

  drawEarth(time) {
    // Save context for clipping
    this.ctx.save()

    // Create circular clipping path for the globe
    this.ctx.beginPath()
    this.ctx.arc(this.earthCenterX, this.earthCenterY, this.earthRadius, 0, Math.PI * 2)
    this.ctx.clip()

    // Always draw a base earth background first (even while textures load)
    const baseGradient = this.ctx.createRadialGradient(
      this.earthCenterX - this.earthRadius * 0.3,
      this.earthCenterY - this.earthRadius * 0.3,
      0,
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius,
    )
    baseGradient.addColorStop(0, "rgba(70, 140, 220, 1)")
    baseGradient.addColorStop(0.3, "rgba(50, 100, 180, 1)")
    baseGradient.addColorStop(0.7, "rgba(30, 70, 140, 1)")
    baseGradient.addColorStop(1, "rgba(20, 40, 80, 1)")

    this.ctx.fillStyle = baseGradient
    this.ctx.fill()

    // Draw the earth texture on top if loaded
    if (this.texturesReady && this.earthTexture2 && this.earthTexture2.complete) {
      const textureToUse = this.earthTexture2

      // Set lower opacity initially to blend with base gradient
      this.ctx.globalAlpha = 0.85

      // Instead of complex wrapping, use multiple overlapping textures for seamless rotation
      const rotationOffset = (this.rotation / 360) * (this.earthRadius * 2)
      
      // Draw primary texture
      this.ctx.drawImage(
        textureToUse,
        this.earthCenterX - this.earthRadius - rotationOffset,
        this.earthCenterY - this.earthRadius,
        this.earthRadius * 2,
        this.earthRadius * 2
      )
      
      // Draw secondary texture for seamless loop (positioned to the right)
      this.ctx.drawImage(
        textureToUse,
        this.earthCenterX - this.earthRadius - rotationOffset + (this.earthRadius * 2),
        this.earthCenterY - this.earthRadius,
        this.earthRadius * 2,
        this.earthRadius * 2
      )
      
      // Draw tertiary texture for complete coverage (positioned to the left)
      this.ctx.drawImage(
        textureToUse,
        this.earthCenterX - this.earthRadius - rotationOffset - (this.earthRadius * 2),
        this.earthCenterY - this.earthRadius,
        this.earthRadius * 2,
        this.earthRadius * 2
      )

      // Reset opacity
      this.ctx.globalAlpha = 1.0
    }

    // Restore context from clipping
    this.ctx.restore()

    // Add soft edge blending to eliminate harsh planet border
    this.ctx.save()
    
    // Create a radial gradient mask for soft edge blending
    const edgeMask = this.ctx.createRadialGradient(
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 0.85, // Start fade inside planet edge
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.05  // End fade just outside planet edge
    )
    
    edgeMask.addColorStop(0, "rgba(0, 0, 0, 0)")     // Transparent inside
    edgeMask.addColorStop(0.7, "rgba(0, 0, 0, 0)")   // Still transparent
    edgeMask.addColorStop(0.95, "rgba(0, 0, 0, 0.3)") // Start fading planet
    edgeMask.addColorStop(1, "rgba(0, 0, 0, 0.8)")    // Strong fade at edge
    
    // Apply the edge blending
    this.ctx.globalCompositeOperation = "destination-out"
    this.ctx.fillStyle = edgeMask
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
    
    this.ctx.restore()

    // Draw atmospheric glow
    this.drawAtmosphere()
  }

  drawAtmosphere() {
    // Create multiple atmospheric layers with gradual fade-out for seamless blending
    
    // Layer 1: Close atmospheric glow
    const innerGlow = this.ctx.createRadialGradient(
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 0.95,
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.2,
    )
    innerGlow.addColorStop(0, "rgba(100, 200, 255, 0.2)")
    innerGlow.addColorStop(0.4, "rgba(80, 180, 255, 0.15)")
    innerGlow.addColorStop(0.8, "rgba(60, 160, 255, 0.08)")
    innerGlow.addColorStop(1, "rgba(40, 140, 255, 0)")

    this.ctx.fillStyle = innerGlow
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Layer 2: Extended atmospheric diffusion (seamless fade)
    const midGlow = this.ctx.createRadialGradient(
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.1,
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.8,
    )
    midGlow.addColorStop(0, "rgba(120, 220, 255, 0.08)")
    midGlow.addColorStop(0.3, "rgba(100, 200, 255, 0.05)")
    midGlow.addColorStop(0.6, "rgba(80, 180, 255, 0.03)")
    midGlow.addColorStop(0.85, "rgba(60, 160, 255, 0.01)")
    midGlow.addColorStop(1, "rgba(40, 140, 255, 0)")

    this.ctx.fillStyle = midGlow
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Layer 3: Ultra-soft outer diffusion (completely seamless)
    const outerGlow = this.ctx.createRadialGradient(
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.5,
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 2.5,
    )
    outerGlow.addColorStop(0, "rgba(140, 240, 255, 0.03)")
    outerGlow.addColorStop(0.4, "rgba(120, 220, 255, 0.02)")
    outerGlow.addColorStop(0.7, "rgba(100, 200, 255, 0.01)")
    outerGlow.addColorStop(0.9, "rgba(80, 180, 255, 0.005)")
    outerGlow.addColorStop(1, "rgba(60, 160, 255, 0)")

    this.ctx.fillStyle = outerGlow
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Layer 4: Subtle rim lighting effect for 3D depth
    const rimLight = this.ctx.createRadialGradient(
      this.earthCenterX - this.earthRadius * 0.3,
      this.earthCenterY - this.earthRadius * 0.2,
      this.earthRadius * 0.8,
      this.earthCenterX,
      this.earthCenterY,
      this.earthRadius * 1.3,
    )
    rimLight.addColorStop(0, "rgba(0, 0, 0, 0)")
    rimLight.addColorStop(0.6, "rgba(0, 0, 0, 0)")
    rimLight.addColorStop(0.8, "rgba(120, 220, 255, 0.06)")
    rimLight.addColorStop(0.95, "rgba(80, 180, 255, 0.03)")
    rimLight.addColorStop(1, "rgba(40, 140, 255, 0)")

    this.ctx.fillStyle = rimLight
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
  }

  drawNetworkGrid(time) {
    // Draw the geometric network pattern
    this.ctx.strokeStyle = "rgba(100, 200, 255, 0.2)"
    this.ctx.lineWidth = 0.5

    const visibleNodes = []

    // Get visible nodes
    for (const node of this.networkNodes) {
      const point = this.lonLatToPoint(node.lon, node.lat, this.earthRadius * 1.02, this.rotation)
      if (point && point.visibility > 0.4) {
        visibleNodes.push({
          ...node,
          point,
          pulse: Math.sin(time * 0.003 + node.pulsePhase) * 0.5 + 0.5,
        })
      }
    }

    // Draw connections between nearby nodes
    for (let i = 0; i < visibleNodes.length; i++) {
      for (let j = i + 1; j < visibleNodes.length; j++) {
        const node1 = visibleNodes[i]
        const node2 = visibleNodes[j]

        const distance = Math.sqrt(
          Math.pow(node1.point.x - node2.point.x, 2) + Math.pow(node1.point.y - node2.point.y, 2),
        )

        // Only connect nearby nodes
        if (distance < this.earthRadius * 0.5) {
          const opacity = Math.max(0, 0.4 - distance / (this.earthRadius * 1.5))
          const pulseEffect = (node1.pulse + node2.pulse) / 2

          this.ctx.beginPath()
          this.ctx.moveTo(node1.point.x, node1.point.y)
          this.ctx.lineTo(node2.point.x, node2.point.y)
          this.ctx.strokeStyle = `rgba(100, 200, 255, ${opacity * pulseEffect * node1.point.visibility * node2.point.visibility})`
          this.ctx.stroke()
        }
      }
    }

    // Draw nodes
    for (const node of visibleNodes) {
      const size = 1 + node.intensity * 1.5 * node.pulse
      this.ctx.beginPath()
      this.ctx.arc(node.point.x, node.point.y, size, 0, Math.PI * 2)
      this.ctx.fillStyle = `rgba(255, 255, 255, ${0.7 * node.point.visibility * node.pulse})`
      this.ctx.fill()
    }
  }

  drawConnections(time) {
    // Draw regular connections
    const visibleConnections = []

    for (const conn of this.connections) {
      const fromPoint = this.lonLatToPoint(conn.from.lon, conn.from.lat, this.earthRadius * 1.03, this.rotation)
      const toPoint = this.lonLatToPoint(conn.to.lon, conn.to.lat, this.earthRadius * 1.03, this.rotation)

      if (fromPoint && toPoint && fromPoint.visibility > 0.3 && toPoint.visibility > 0.3) {
        visibleConnections.push({
          ...conn,
          fromPoint,
          toPoint,
          zIndex: (fromPoint.z + toPoint.z) / 2,
        })
      }
    }

    // Sort by z-index
    visibleConnections.sort((a, b) => a.zIndex - b.zIndex)

    // Draw connections with enhanced effects
    for (const conn of visibleConnections) {
      if (!conn.active) continue

      const { fromPoint, toPoint, progress, color, width, importance } = conn

      // Calculate control point for curved line
      const midX = (fromPoint.x + toPoint.x) / 2
      const midY = (fromPoint.y + toPoint.y) / 2
      const distance = Math.sqrt(Math.pow(toPoint.x - fromPoint.x, 2) + Math.pow(toPoint.y - fromPoint.y, 2))

      const curveHeight = distance * 0.2
      const controlX = midX
      const controlY = midY - curveHeight

      // Draw the main path
      this.ctx.beginPath()
      this.ctx.moveTo(fromPoint.x, fromPoint.y)
      this.ctx.quadraticCurveTo(controlX, controlY, toPoint.x, toPoint.y)

      const gradient = this.ctx.createLinearGradient(fromPoint.x, fromPoint.y, toPoint.x, toPoint.y)
      gradient.addColorStop(0, "rgba(100, 200, 255, 0.2)")
      gradient.addColorStop(progress * 0.7, color)
      gradient.addColorStop(Math.min(1, progress * 1.3), "rgba(255, 255, 255, 0.9)")
      gradient.addColorStop(1, "rgba(100, 200, 255, 0.2)")

      this.ctx.strokeStyle = gradient
      this.ctx.lineWidth = width * importance
      this.ctx.stroke()

      // Draw glow effect
      this.ctx.beginPath()
      this.ctx.moveTo(fromPoint.x, fromPoint.y)
      this.ctx.quadraticCurveTo(controlX, controlY, toPoint.x, toPoint.y)
      this.ctx.strokeStyle = `rgba(100, 200, 255, ${0.15 * importance})`
      this.ctx.lineWidth = width * importance * 3
      this.ctx.stroke()
    }

    // Draw pulsing connections
    for (const conn of this.pulsingConnections) {
      const fromPoint = this.lonLatToPoint(conn.from.lon, conn.from.lat, this.earthRadius * 1.03, this.rotation)
      const toPoint = this.lonLatToPoint(conn.to.lon, conn.to.lat, this.earthRadius * 1.03, this.rotation)

      if (fromPoint && toPoint && fromPoint.visibility > 0.3 && toPoint.visibility > 0.3) {
        const midX = (fromPoint.x + toPoint.x) / 2
        const midY = (fromPoint.y + toPoint.y) / 2
        const distance = Math.sqrt(Math.pow(toPoint.x - fromPoint.x, 2) + Math.pow(toPoint.y - fromPoint.y, 2))

        const curveHeight = distance * 0.2
        const controlX = midX
        const controlY = midY - curveHeight

        const pulseIntensity = Math.sin(conn.pulse) * 0.5 + 0.5

        this.ctx.beginPath()
        this.ctx.moveTo(fromPoint.x, fromPoint.y)
        this.ctx.quadraticCurveTo(controlX, controlY, toPoint.x, toPoint.y)
        this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.9 * pulseIntensity})`
        this.ctx.lineWidth = conn.width * (1 + pulseIntensity * 0.5)
        this.ctx.stroke()

        conn.pulse += conn.pulseSpeed
      }
    }

    // Draw city points
    for (const location of this.locations) {
      const point = this.lonLatToPoint(location.lon, location.lat, this.earthRadius * 1.04, this.rotation)
      if (point && point.visibility > 0.4) {
        const size = 2 + location.importance * 2.5
        const pulse = Math.sin(time * 0.004 + location.importance * 10) * 0.4 + 0.6

        // Outer glow
        this.ctx.beginPath()
        this.ctx.arc(point.x, point.y, size * 2.5, 0, Math.PI * 2)
        this.ctx.fillStyle = `rgba(255, 200, 100, ${0.15 * pulse * point.visibility})`
        this.ctx.fill()

        // Main point
        this.ctx.beginPath()
        this.ctx.arc(point.x, point.y, size, 0, Math.PI * 2)
        this.ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * point.visibility})`
        this.ctx.fill()

        // Inner core
        this.ctx.beginPath()
        this.ctx.arc(point.x, point.y, size * 0.6, 0, Math.PI * 2)
        this.ctx.fillStyle = `rgba(100, 200, 255, ${pulse * point.visibility})`
        this.ctx.fill()
      }
    }
  }

  updateConnections() {
    for (const conn of this.connections) {
      if (conn.active) {
        conn.progress += conn.speed

        if (conn.progress >= 1) {
          conn.progress = 0
          conn.active = Math.random() > 0.3 // 70% chance to remain active
        }
      } else if (Math.random() > 0.99) {
        // Small chance to activate inactive connections
        conn.active = true
        conn.progress = 0
      }
    }
  }

  animate() {
    if (!this.isInitialized) return
    
    const time = Date.now() * 0.001

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw background gradient - Enhanced for better integration with Earth
    const bgGradient = this.ctx.createRadialGradient(
      this.canvas.width * 0.85, // Adjusted to complement new Earth position
      this.canvas.height * 0.5, // Centered with Earth
      0,
      this.canvas.width * 0.7,
      this.canvas.height * 0.5,
      Math.max(this.canvas.width, this.canvas.height) * 1.2,
    )
    bgGradient.addColorStop(0, "rgba(25, 35, 55, 0.8)") // Brighter near Earth
    bgGradient.addColorStop(0.3, "rgba(20, 30, 45, 0.9)")
    bgGradient.addColorStop(0.6, "rgba(15, 20, 35, 1)")
    bgGradient.addColorStop(1, "rgba(8, 12, 20, 1)") // Darker at edges

    this.ctx.fillStyle = bgGradient
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Add subtle space nebula effect for better integration
    const nebulaGradient = this.ctx.createRadialGradient(
      this.canvas.width * 0.9, // Adjusted to new Earth position
      this.canvas.height * 0.4,
      0,
      this.canvas.width * 0.9,
      this.canvas.height * 0.4,
      this.earthRadius * 1.5,
    )
    nebulaGradient.addColorStop(0, "rgba(74, 158, 255, 0.1)")
    nebulaGradient.addColorStop(0.5, "rgba(50, 120, 200, 0.05)")
    nebulaGradient.addColorStop(1, "rgba(0, 0, 0, 0)")

    this.ctx.fillStyle = nebulaGradient
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw stars
    this.drawStars(time)

    // Rotate the earth slowly and smoothly
    this.rotation += 0.05 // Reduced speed for smoother animation
    if (this.rotation >= 360) this.rotation = 0

    // Draw earth
    this.drawEarth(time)

    // Draw network grid
    this.drawNetworkGrid(time)

    // Update and draw connections
    this.updateConnections()
    this.drawConnections(time)

    this.animationId = requestAnimationFrame(() => this.animate())
  }

  handleResize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight

    // Recalculate earth size and position - Moved slightly more right while keeping same size
    const minDimension = Math.min(this.canvas.width, this.canvas.height)
    this.earthRadius = minDimension * 0.4 // Updated to match init()
    this.earthCenterX = this.canvas.width * 0.95 // Updated to match init()
    this.earthCenterY = this.canvas.height * 0.5 // Updated to match init()

    // Recreate stars for new dimensions
    this.createStars()
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  }
}

// Testimonials Carousel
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

// Initialize animations when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Only initialize one animation class
  new EarthGlobeAnimation()
  new TestimonialsCarousel()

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
})
