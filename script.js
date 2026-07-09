// ── THREE.JS HERO ──
(function() {
  const container = document.getElementById('canvas-container');
  const W = container.offsetWidth, H = container.offsetHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
  camera.position.set(0, 0, 5);

  // Sphere wireframe (central)
  const sphereGeo = new THREE.IcosahedronGeometry(1.4, 2);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0xc9a158, wireframe: true, transparent: true, opacity: 0.22
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphere);

  // Inner sphere
  const innerGeo = new THREE.IcosahedronGeometry(0.8, 1);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x0b1530, wireframe: true, transparent: true, opacity: 0.1
  });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  scene.add(inner);

  // Orbiting dots
  const dotGeo = new THREE.SphereGeometry(0.04, 8, 8);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xc9a158 });
  const dots = [];
  for (let i = 0; i < 12; i++) {
    const dot = new THREE.Mesh(dotGeo, dotMat.clone());
    const angle = (i / 12) * Math.PI * 2;
    const radius = 2.1 + (Math.random() - 0.5) * 0.6;
    const tilt = (Math.random() - 0.5) * Math.PI * 0.8;
    dots.push({ mesh: dot, angle, radius, tilt, speed: 0.003 + Math.random() * 0.004 });
    scene.add(dot);
  }

  // Particle field
  const particleCount = 600;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x0b1530, size: 0.025, transparent: true, opacity: 0.4
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Ring
  const ringGeo = new THREE.TorusGeometry(2.6, 0.004, 2, 120);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xc9a158, transparent: true, opacity: 0.3 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.3;
  scene.add(ring);

  // Mouse
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Animate
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;

    sphere.rotation.y += 0.004;
    sphere.rotation.x += 0.002;
    inner.rotation.y -= 0.006;
    inner.rotation.z += 0.003;
    ring.rotation.z += 0.003;
    particles.rotation.y += 0.0005;

    dots.forEach(d => {
      d.angle += d.speed;
      d.mesh.position.set(
        Math.cos(d.angle) * d.radius,
        Math.sin(d.tilt + t * 0.5) * 0.8,
        Math.sin(d.angle) * d.radius
      );
      d.mesh.material.opacity = 0.5 + 0.5 * Math.sin(d.angle * 3);
    });

    // Gentle mouse parallax
    scene.rotation.y += (mx * 0.3 - scene.rotation.y) * 0.05;
    scene.rotation.x += (my * 0.15 - scene.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }
  animate();

  // Resize
  window.addEventListener('resize', () => {
    const W = container.offsetWidth, H = container.offsetHeight;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H);
  });
})();

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 100);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
reveals.forEach(el => observer.observe(el));

// ── PROJECTS DATA ──
// To add a project: copy an object below and edit its values (img = base64 data URI).

const projects = [
  {
    category: "Packaging Design",
    name: "Clear",
    type: "Toothpaste Packaging",
    tagline: "Whiter smile. More confidence.",
    desc: "Clear's identity leans on a restrained blue-and-white palette to signal clinical trust and freshness at a glance. Halftone gradients echo bubbling foam and shine, reinforcing the whitening promise without relying on literal imagery. Clean, geometric typography keeps the system feeling precise and confident on shelf.",
    img: "assets/clear.webp"
  },
  {
    category: "Packaging Design",
    name: "Solüs",
    type: "Skincare Packaging Line",
    tagline: "Skin care for a radiant you.",
    desc: "Solüs draws its terracotta and copper tones directly from sun-warmed Mediterranean coastlines, grounding the brand in a specific sense of place. Color-coded labels let each SPF variant stand apart while staying visibly part of one family, so the shelf reads as a cohesive collection rather than separate products. Copper cap detailing adds a touch of warmth and quality that mirrors the brand's premium positioning.",
    img: "assets/solus.webp"
  },
  {
    category: "Marketing",
    name: "Lumina",
    type: "Skincare Campaign",
    tagline: "Deeply hydrating luminosity.",
    desc: "The campaign translates Lumina's gold-infused formula into a visual language built on contrast: deep blue grounds the composition while gold accents carry the idea of radiance and light. Macro texture photography puts the cream's luminous finish front and center, making the product's core benefit immediately visible. The same art direction scales cleanly from billboard to social feed, keeping the brand consistent across every touchpoint.",
    img: "assets/lumina.webp"
  },
  {
    category: "Social Media Design",
    name: "Lunéa Beauty",
    type: "Product Launch Post",
    tagline: "Your shade. Your moment.",
    desc: "For the Satin Berry Crimson launch, editorial-quality photography gives the lipstick a premium, desirable feel rather than a generic product shot. Blending that imagery with native Instagram UI elements makes the promotional post feel organic to the platform, encouraging viewers to engage rather than scroll past. The layout was built as an adaptable template, so the same visual logic could carry through the full discount campaign across TikTok and Instagram.",
    img: "assets/lipstick.webp"
  },
  {
    category: "Brand Identity",
    name: "Natura",
    type: "Granola Brand Identity",
    tagline: "",
    desc: "Natura's identity uses an earthy, kraft-inspired palette and hand-drawn botanical marks to signal wholesome, minimally processed ingredients. The warm, organic typography feels approachable rather than clinical, aligning with the brand's honest, small-batch positioning. Together, the system builds instant shelf recognition for a health-conscious audience.",
    img: "assets/natura.webp"
  },
  {
    category: "Brand Identity",
    name: "Aurelia",
    type: "Skincare Brand Identity",
    tagline: "",
    desc: "Aurelia's identity centers on a refined serif wordmark and a soft, neutral palette to convey quiet luxury rather than clinical efficacy. Subtle gold detailing signals premium quality without tipping into ornamentation, keeping the brand feeling modern and understated. The result is a system built to earn trust through restraint.",
    img: "assets/aurelia.webp"
  },
  {
    category: "Brand Identity",
    name: "Ragua",
    type: "Sparkling Water Brand Identity",
    tagline: "",
    desc: "Ragua's brand system is built around crisp aquatic blues and a fluid, wave-like mark that visually captures movement and effervescence. The clean, minimal typography keeps the identity feeling light and refreshing, mirroring the product itself. Every element was designed to read as pure, clean, and instantly thirst-quenching on shelf.",
    img: "assets/ragua.webp"
  },
  {
    category: "Brand Identity System",
    name: "Condorado",
    type: "Peruvian Coffee — Brand Identity",
    tagline: "",
    desc: "Condorado's mark fuses the silhouette of a coffee bean with symmetrical Andean geometric patterns, rooting the brand in its Peruvian origin. This visual language balances traditional, handcrafted-feeling motifs with a refined, contemporary finish, so the identity reads as premium rather than purely rustic. An earthy color palette and warm typography carry that artisanal heritage through the full system, from the primary logo to whole-bean bags, tins, cups, and retail bags. Repeating the same pixelated Andean mountain pattern across every format keeps the brand instantly recognizable, whether it's sitting on a café counter or a retail shelf.",
    img: ["assets/condorado_brand.webp", "assets/condorado_pack.webp"]
  },
  {
    category: "Web Design",
    name: "Matcha",
    type: "Responsive Web Design",
    tagline: "",
    desc: "Playful, rounded display typography sets an energetic, youthful tone that matches matcha's popularity with a younger audience. Vibrant product photography does the selling, letting the drinks themselves carry the visual weight of the site. The responsive layout was built to keep that same energy intact, from a full desktop menu down to a single-column mobile view.",
    img: "assets/matcha.webp"
  },
  {
    category: "Web Design",
    name: "Serenity Spa",
    type: "Responsive Web Design",
    tagline: "",
    desc: "Soft neutrals and generous white space were chosen to let the site feel unhurried, mirroring the calm a visitor should expect from the spa itself. Botanical imagery reinforces the wellness positioning without competing with the content. An editorial, easy-to-follow layout guides visitors gently from services to booking, keeping the experience as soothing as the brand promises.",
    img: "assets/serenity.webp"
  },
  {
    category: "Print Design",
    name: "Horizon Residences",
    type: "Real Estate Brochure",
    tagline: "",
    desc: "A navy-and-gold palette signals stability and quiet luxury, positioning the development toward serious, high-end buyers rather than a broad audience. The editorial grid gives floor plans, amenities, and location the same polished treatment as a design magazine feature, letting the property feel aspirational. Every spread was paced to build anticipation before revealing the finer details.",
    img: "assets/horizon.webp"
  }
];

function renderProjects() {
  const container = document.getElementById('work-projects');
  const row = (p, i) => {
    if (Array.isArray(p.img)) {
      return `
    <div class="project-case">
      <div class="project-case-images">
        ${p.img.map(src => `<img class="project-img" src="${src}" alt="${p.name} — ${p.type}" loading="lazy">`).join('')}
      </div>
      <div class="project-detail">
        <p class="project-detail-label">${String(i + 1).padStart(2, '0')} — ${p.category}</p>
        <h3>${p.name}</h3>
        <p class="project-type">${p.type}</p>
        ${p.tagline ? `<p class="project-detail-tagline">${p.tagline}</p>` : ''}
        ${p.desc ? `<p class="project-detail-desc">${p.desc}</p>` : ''}
      </div>
    </div>
  `;
    }
    return `
    <div class="project-group">
      <img class="project-img" src="${p.img}" alt="${p.name} — ${p.type}" loading="lazy">
      <div class="project-detail">
        <p class="project-detail-label">${String(i + 1).padStart(2, '0')} — ${p.category}</p>
        <h3>${p.name}</h3>
        <p class="project-type">${p.type}</p>
        ${p.tagline ? `<p class="project-detail-tagline">${p.tagline}</p>` : ''}
        ${p.desc ? `<p class="project-detail-desc">${p.desc}</p>` : ''}
      </div>
    </div>
  `;
  };
  const card = (p, i) => `
    <div class="bi-card">
      <img class="project-img" src="${p.img}" alt="${p.name} — ${p.type}" loading="lazy">
      <p class="project-detail-label">${String(i + 1).padStart(2, '0')}</p>
      <h3>${p.name}</h3>
      <p class="project-type">${p.type}</p>
    </div>
  `;
  const BI = 'Brand Identity';
  let html = '', gridDone = false;
  projects.forEach((p, i) => {
    if (p.category !== BI) { html += row(p, i); return; }
    if (gridDone) return;
    gridDone = true;
    const items = projects.map((q, j) => [q, j]).filter(([q]) => q.category === BI);
    html += `
    <div class="bi-header">
      <h2>Brand Identity</h2><span>${items.length} Projects</span>
    </div>
    <div class="bi-grid">${items.map(([q, j]) => card(q, j)).join('')}</div>
  `;
  });
  container.innerHTML = html;
}
renderProjects();
