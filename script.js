// PROFESSIONAL 3D & ANIMATION LOGIC

// 1. THREE.JS: ELEGANT NETWORK SPHERE
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();

    // Camera Setup for Split Screen (Shifted right)
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 8;
    camera.position.x = 2; // Shift camera to make 'space' on the left for text

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Create a Sphere of Nodes (Representing Global Connection)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    const radius = 4;
    const color1 = new THREE.Color(0x8B0000); // Burgundy
    const color2 = new THREE.Color(0x1a1a1a); // Dark Grey

    for (let i = 0; i < particlesCount * 3; i += 3) {
        // Spherical distribution
        const r = radius * Math.cbrt(Math.random());
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        posArray[i] = x;
        posArray[i + 1] = y;
        posArray[i + 2] = z;

        // Color mix
        const mixedColor = Math.random() > 0.5 ? color1 : color2;
        colorArray[i] = mixedColor.r;
        colorArray[i + 1] = mixedColor.g;
        colorArray[i + 2] = mixedColor.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const material = new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const sphereMesh = new THREE.Points(particlesGeometry, material);
    scene.add(sphereMesh);

    // Connecting Lines (Subtle)
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x8B0000,
        transparent: true,
        opacity: 0.05 // Very subtle
    });

    // Create a separate coarser geometry for lines to avoid too many lines
    const lineGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(radius, 1));
    const lines = new THREE.LineSegments(lineGeo, lineMaterial);
    scene.add(lines);

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;

    // Smooth dampening values
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
    });

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
        targetX = mouseX * 0.001;
        targetY = mouseY * 0.001;

        sphereMesh.rotation.y += 0.002;
        sphereMesh.rotation.x += 0.001;

        lines.rotation.y += 0.002;
        lines.rotation.x += 0.001;

        // Gentle Parallax
        sphereMesh.rotation.y += 0.05 * (targetX - sphereMesh.rotation.y);
        sphereMesh.rotation.x += 0.05 * (targetY - sphereMesh.rotation.x);

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    animate();

    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// 2. GSAP: PROFESSIONAL ENTRANCES
const initAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal
    const tl = gsap.timeline();

    tl.from(".brand-pill", { y: -20, opacity: 0, duration: 0.8, ease: "power2.out" })
        .from(".hero-title span", { y: 50, opacity: 0, stagger: 0.2, duration: 1, ease: "power3.out" }, "-=0.4")
        .from(".hero-subtitle, .hero-meta", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .from(".btn-royal", { scale: 0.9, opacity: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4");

    // Value Cards Stagger
    gsap.from(".value-card", {
        scrollTrigger: {
            trigger: ".cards-grid",
            start: "top 80%"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Form Reveal
    gsap.from(".glass-panel", {
        scrollTrigger: {
            trigger: ".register-section",
            start: "top 75%"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
};

// 3. FORM LOGIC (Simple & Clean)
const initForm = () => {
    const fileInput = document.getElementById('proofUpload');
    const fileMsg = document.querySelector('.file-msg');

    if (fileInput && fileMsg) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                fileMsg.textContent = e.target.files[0].name;
                fileMsg.style.color = "#8B0000";
            }
        });
    }

    const form = document.getElementById('registrationForm');
    const successMsg = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            const originalText = btn.textContent;

            btn.textContent = "Processing Application...";
            btn.style.opacity = "0.7";

            setTimeout(() => {
                form.style.display = 'none';
                successMsg.classList.remove('hidden');

                // Animate success message
                gsap.from("#successMessage", { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out" });
            }, 2000);
        });
    }
};

window.addEventListener('load', () => {
    initThreeJS();
    initAnimations();
    initForm();
});
