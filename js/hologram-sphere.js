/**
 * 3D Holographic Wireframe Radar & Celestial Sphere Visualizer
 * Pure HTML5 Canvas rendering running at 60 FPS
 */

class HologramSphere {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.points = [];
    this.satellites = [];
    this.numPoints = 160;
    this.radius = 140;
    this.angleX = 0;
    this.angleY = 0;
    this.rotSpeedX = 0.003;
    this.rotSpeedY = 0.006;
    this.radarAngle = 0;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Generate Sphere Points (Fibonacci sphere distribution)
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle
    for (let i = 0; i < this.numPoints; i++) {
      const y = 1 - (i / (this.numPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      this.points.push({
        x: x * this.radius,
        y: y * this.radius,
        z: z * this.radius,
        baseSize: Math.random() * 1.5 + 1.2,
        pulse: Math.random() * Math.PI * 2
      });
    }

    // Add 3 Orbital Satellites
    for (let i = 0; i < 3; i++) {
      this.satellites.push({
        orbitRadius: this.radius * (1.35 + i * 0.22),
        speed: 0.015 * (i % 2 === 0 ? 1 : -1.2),
        angle: (i * Math.PI * 2) / 3,
        inclination: 0.4 + i * 0.35,
        color: i === 0 ? '#00fff5' : i === 1 ? '#ff007f' : '#39ff14'
      });
    }

    // Interactive mouse drag/hover rotation
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      this.rotSpeedY = mouseX * 0.02;
      this.rotSpeedX = mouseY * 0.02;
    });

    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width || 420;
    this.height = rect.height || 420;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);
    this.radius = Math.min(this.width, this.height) * 0.32;
  }

  rotatePoint(p, angleX, angleY) {
    // Rotate Y
    let cosY = Math.cos(angleY);
    let sinY = Math.sin(angleY);
    let x1 = p.x * cosY + p.z * sinY;
    let z1 = -p.x * sinY + p.z * cosY;

    // Rotate X
    let cosX = Math.cos(angleX);
    let sinX = Math.sin(angleX);
    let y2 = p.y * cosX - z1 * sinX;
    let z2 = p.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  animate() {
    this.angleX += this.rotSpeedX;
    this.angleY += this.rotSpeedY;
    this.radarAngle += 0.025;

    const ctx = this.ctx;
    const cx = this.width / 2;
    const cy = this.height / 2;

    ctx.clearRect(0, 0, this.width, this.height);

    // Draw Holographic Radar Rings
    ctx.save();
    ctx.translate(cx, cy);

    // Outer grid rings
    ctx.strokeStyle = 'rgba(0, 255, 245, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 1.3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.7, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshairs
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(-this.radius * 1.4, 0);
    ctx.lineTo(this.radius * 1.4, 0);
    ctx.moveTo(0, -this.radius * 1.4);
    ctx.lineTo(0, this.radius * 1.4);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating Radar Sweep Line
    const radarX = Math.cos(this.radarAngle) * this.radius * 1.35;
    const radarY = Math.sin(this.radarAngle) * this.radius * 1.35;
    const grad = ctx.createLinearGradient(0, 0, radarX, radarY);
    grad.addColorStop(0, 'rgba(0, 255, 245, 0)');
    grad.addColorStop(1, 'rgba(0, 255, 245, 0.4)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radarX, radarY);
    ctx.stroke();

    // Projected 3D Sphere Points
    const projected = this.points.map((p) => {
      const rot = this.rotatePoint(p, this.angleX, this.angleY);
      const scale = (rot.z + this.radius * 2) / (this.radius * 2.5);
      return {
        x: rot.x,
        y: rot.y,
        z: rot.z,
        scale: scale,
        baseSize: p.baseSize,
        pulse: p.pulse
      };
    });

    // Sort by Z for proper depth
    projected.sort((a, b) => a.z - b.z);

    // Draw connecting wireframe lines between nearby points
    ctx.strokeStyle = 'rgba(0, 255, 245, 0.15)';
    ctx.lineWidth = 0.75;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const dx = projected[i].x - projected[j].x;
        const dy = projected[i].y - projected[j].y;
        const dz = projected[i].z - projected[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 42 && projected[i].z > -20 && projected[j].z > -20) {
          const alpha = (1 - dist / 42) * 0.3 * Math.min(projected[i].scale, projected[j].scale);
          ctx.strokeStyle = `rgba(0, 255, 245, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw Points
    projected.forEach((p) => {
      const alpha = Math.max(0.15, (p.z + this.radius) / (this.radius * 2));
      const size = Math.max(0.8, p.baseSize * p.scale);
      
      ctx.fillStyle = p.z > 20 ? '#00fff5' : 'rgba(100, 160, 255, 0.6)';
      ctx.shadowColor = '#00fff5';
      ctx.shadowBlur = p.z > 40 ? 8 : 0;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;

    // Draw Orbital Satellites
    this.satellites.forEach((sat) => {
      sat.angle += sat.speed;
      const satX = Math.cos(sat.angle) * sat.orbitRadius;
      const rawSatZ = Math.sin(sat.angle) * sat.orbitRadius;
      const satY = Math.sin(sat.angle) * Math.sin(sat.inclination) * sat.orbitRadius * 0.5;

      ctx.fillStyle = sat.color;
      ctx.shadowColor = sat.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(satX, satY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Satellite telemetry text
      ctx.shadowBlur = 0;
      ctx.font = '9px "JetBrains Mono"';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillText(`SAT//0${sat.color === '#00fff5' ? 1 : sat.color === '#ff007f' ? 2 : 3}`, satX + 6, satY - 4);
    });

    ctx.restore();
    requestAnimationFrame(() => this.animate());
  }
}

// Instantiate upon DOM ready
window.addEventListener('DOMContentLoaded', () => {
  new HologramSphere('hologram-canvas');
});
