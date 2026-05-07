"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import * as THREE from 'three';
import { 
  Mail, Phone, Send, Code, Layout, Smartphone, Globe, MessageSquare, 
  X, ChevronDown, Monitor, ShoppingBag, PieChart, ExternalLink,
  ArrowRight, Layers, Zap, Terminal, Activity, Users, DollarSign, Hexagon, Menu, CheckCircle2, Sparkles, Cpu, Braces
} from 'lucide-react';

// --- INLINE STYLES FOR SHINE AND TEXT ---
const customStyles = `
  @keyframes shine {
    0% { background-position: 200% center; }
    100% { background-position: -200% center; }
  }
  .animate-shine {
    background-size: 200% auto;
    animation: shine 4s linear infinite;
  }
  
  .stretchy-text {
    display: inline-block;
    transform-origin: bottom center;
  }

  /* Hide native cursor for custom trail */
  @media (pointer: fine) {
    * { cursor: none !important; }
  }
`;

// --- MODERN UI COMPONENTS ---
const Section = ({ id, title, subtitle, children, className = "" }) => {
  return (
    <section id={id} className={`py-20 md:py-28 lg:py-36 relative z-10 overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
            className="mb-12 md:mb-16 lg:mb-24 flex flex-col items-center text-center"
          >
            {subtitle && (
              <span className="flex items-center gap-2 text-rose-700 font-mono text-xs sm:text-sm tracking-widest uppercase mb-3 font-bold bg-rose-100/50 border border-rose-200/50 px-4 py-1.5 rounded-full shadow-sm">
                <Sparkles size={14} className="animate-pulse" /> {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-stone-900 tracking-tight drop-shadow-sm">
                {title}
              </h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};

// Premium Glass Card with Scroll Reveal
const BentoCard = ({ children, className = "", delay = 0 }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, type: "spring", bounce: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-white/60 backdrop-blur-2xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden relative group transition-all duration-500 hover:shadow-[0_20px_40px_rgba(159,18,57,0.1)] hover:-translate-y-1.5 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl lg:rounded-3xl transition duration-500 hidden md:block"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.8), transparent 70%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showHero, setShowHero] = useState(false);
  const [activeUI, setActiveUI] = useState('dashboard');
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Parallax Scroll Tracking
  const { scrollYProgress, scrollY } = useScroll();
  const heroTextOpacity = useTransform(scrollY, [0, 400], [1, 0]); 
  const dustParallax = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  const [navHidden, setNavHidden] = useState(false);
  const [navGlass, setNavGlass] = useState(false);

  // --- REDESIGNED MODERN CURSOR VARIABLES ---
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 350, damping: 28 });
  const ringY = useSpring(cursorY, { stiffness: 350, damping: 28 });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const tiltX = useSpring(normX, { stiffness: 100, damping: 30 });
  const tiltY = useSpring(normY, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(tiltY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(tiltX, [-0.5, 0.5], ["-15deg", "15deg"]);

  // --- OPTIMIZED CURSOR TRACKING ---
  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX); 
      cursorY.set(e.clientY);
      normX.set(e.clientX / window.innerWidth - 0.5);
      normY.set(e.clientY / window.innerHeight - 0.5);
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [cursorX, cursorY, normX, normY]);

  // --- OPTIMIZED HOVER DETECTION ---
  useEffect(() => {
    const handleMouseOver = (e) => {
      if (e.target) {
        const isTarget = e.target.tagName.toLowerCase() === 'button' || 
                         e.target.tagName.toLowerCase() === 'a' || 
                         e.target.closest('button') || 
                         e.target.closest('a');
        setIsHovering(isTarget);
      }
    };
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 50) setNavGlass(true);
    else setNavGlass(false);
    if (latest > previous && latest > 300) setNavHidden(true);
    else setNavHidden(false);
  });

  useEffect(() => {
    const handleStartHero = () => {
      const t = setTimeout(() => setShowHero(true), 700); 
      return () => clearTimeout(t);
    };
    window.addEventListener('startHeroTransition', handleStartHero);
    return () => window.removeEventListener('startHeroTransition', handleStartHero);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500); 
    return () => clearTimeout(timer);
  }, []);

  // --- THREE.JS BACKGROUND WITH MEANINGFUL SCROLL MORPHING ---
  useEffect(() => {
    if (isLoading || !canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfafaf9, 0.008); 

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true, powerPreference: "high-performance" });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const isMobileDevice = window.innerWidth < 768;

    const createDotTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 128, 128);
      ctx.beginPath();
      ctx.arc(64, 64, 60, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      return new THREE.CanvasTexture(canvas);
    };
    const dotTexture = createDotTexture();

    const createTextPoints = (text) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 256;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '900 140px Arial, sans-serif'; 
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const points = [];
      const step = isMobileDevice ? 5 : 3; 
      for (let y = 0; y < canvas.height; y += step) { 
        for (let x = 0; x < canvas.width; x += step) {
          if (imgData[(y * canvas.width + x) * 4] > 128) {
            points.push(new THREE.Vector3((x - canvas.width/2) * 0.08, -(y - canvas.height/2) * 0.08, 0));
          }
        }
      }
      return points.length > 0 ? points : [new THREE.Vector3(0,0,0)]; 
    };
    const welcomePoints = createTextPoints("WELCOME");

    const tubularSegments = isMobileDevice ? 150 : 250;
    const radialSegments = isMobileDevice ? 25 : 45;
    const geometry = new THREE.TorusKnotGeometry(20, 5, tubularSegments, radialSegments);
    const positionAttribute = geometry.attributes.position;
    
    const currentPositions = [];
    const shapeWelcome = [];
    const shapeKnot = [];
    const shapeGalaxy = [];
    const shapeHelix = [];
    const shapeSphere = []; 
    
    const particleSpeeds = new Float32Array(positionAttribute.count);
    const driftOffsets = []; 
    
    const total = positionAttribute.count;
    
    for (let i = 0; i < total; i++) {
      // 0. Welcome Text
      const wPt = welcomePoints[i % welcomePoints.length].clone();
      wPt.add(new THREE.Vector3((Math.random()-0.5)*0.5, (Math.random()-0.5)*0.5, (Math.random()-0.5)*2)); 
      shapeWelcome.push(wPt);
      
      const startPt = new THREE.Vector3(
          (Math.random() - 0.5) * 300,
          (Math.random() - 0.5) * 300,
          (Math.random() - 0.5) * 300 + 50 
      );
      currentPositions.push(startPt);

      // 1. Torus Knot (Hero)
      const v = new THREE.Vector3().fromBufferAttribute(positionAttribute, i);
      shapeKnot.push(v.clone());
      
      // 2. DNA Helix (About section)
      const angle = (i / total) * Math.PI * 50; 
      const hRadius = 18;
      const hY = (i / total) * 90 - 45; 
      shapeHelix.push(new THREE.Vector3(Math.cos(angle) * hRadius, hY, Math.sin(angle) * hRadius));
      
      // 3. Swirling Galaxy (Services/Showcase)
      const t = (i / total) * Math.PI * 2;
      const radius = 25 + Math.random() * 5;
      const galX = Math.cos(t) * radius + (Math.random() - 0.5) * 5;
      const galY = Math.sin(t) * radius * Math.sin(t * 3) + (Math.random() - 0.5) * 5;
      const galZ = Math.sin(t) * radius + (Math.random() - 0.5) * 5;
      shapeGalaxy.push(new THREE.Vector3(galX, galY, galZ)); 

      // 4. Perfect Sphere (Pricing/Contact)
      const phi = Math.acos(-1 + (2 * i) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;
      const rSphere = 22 + (Math.random() - 0.5) * 1.5;
      shapeSphere.push(new THREE.Vector3(
          rSphere * Math.cos(theta) * Math.sin(phi),
          rSphere * Math.sin(theta) * Math.sin(phi),
          rSphere * Math.cos(phi)
      ));

      particleSpeeds[i] = 0.1 + Math.random() * 0.15; 

      driftOffsets.push(new THREE.Vector3(
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 40
      ));
    }

    const shapes = [shapeWelcome, shapeKnot, shapeHelix, shapeGalaxy, shapeSphere];

    for(let i=0; i<total; i++) {
        positionAttribute.setXYZ(i, currentPositions[i].x, currentPositions[i].y, currentPositions[i].z);
    }
    positionAttribute.needsUpdate = true;

    const pointsMaterial = new THREE.PointsMaterial({
      color: 0xffffff, 
      size: isMobileDevice ? 0.35 : 0.25, 
      map: dotTexture, 
      transparent: true,
      alphaTest: 0.5, 
      opacity: 1.0, 
      blending: THREE.NormalBlending, 
      depthWrite: false,
      sizeAttenuation: true 
    });
    const mainMesh = new THREE.Points(geometry, pointsMaterial);
    scene.add(mainMesh);

    // --- SATELLITE OBJECTS ---
    const cloneDensity = isMobileDevice ? 6 : 8; 
    const cloneCount = Math.floor(positionAttribute.count / cloneDensity);
    const cloneGeo = new THREE.BufferGeometry();
    const clonePosArray = new Float32Array(cloneCount * 3);
    cloneGeo.setAttribute('position', new THREE.BufferAttribute(clonePosArray, 3));

    const satMat = new THREE.PointsMaterial({ 
      color: 0xffffff, 
      size: isMobileDevice ? 0.35 : 0.25,
      map: dotTexture, 
      transparent: true, 
      alphaTest: 0.5,
      opacity: 1.0, 
      blending: THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true 
    });

    const satellites = [
      new THREE.Points(cloneGeo, satMat),
      new THREE.Points(cloneGeo, satMat),
      new THREE.Points(cloneGeo, satMat)
    ];
    satellites.forEach(s => { s.visible = false; scene.add(s); });

    camera.position.z = 50;

    let targetX = 0;
    let targetY = 0;
    const mouse3D = new THREE.Vector3(0, 0, 0);

    const handleThreeMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse3D.set(targetX * 50, targetY * 30, 0); 
    };
    window.addEventListener('mousemove', handleThreeMouseMove);

    let currentScroll = 0;
    let smoothScroll = 0;
    const handleThreeScroll = () => { currentScroll = window.scrollY; };
    window.addEventListener('scroll', handleThreeScroll);

    let targetShapeIndex = 0; 
    let morphPulse = 0; 
    let shockwave = 0; 
    let isIntroPhase = true;

    const shapeColors = [
      new THREE.Color(0x333333), // 0: Welcome
      new THREE.Color(0x800020), // 1: Knot 
      new THREE.Color(0xd97706), // 2: Helix 
      new THREE.Color(0x9f1239), // 3: Galaxy 
      new THREE.Color(0x44403c)  // 4: Sphere 
    ];
    let targetColor = shapeColors[0]; 

    const finishIntro = () => {
      if (!isIntroPhase) return;
      isIntroPhase = false;
      targetShapeIndex = 1; 
      morphPulse = 1.0; 
      shockwave = 1.0;
      targetColor = shapeColors[1];
      satellites.forEach(s => { s.visible = true; });
      
      window.dispatchEvent(new Event('startHeroTransition'));
      
      for (let i = 0; i < total; i++) {
         particleSpeeds[i] = 0.01 + Math.random() * 0.02; 
      }
    };

    const introTimer = setTimeout(finishIntro, 1000);

    const handleGlobalClick = () => {
      if (isIntroPhase) {
        clearTimeout(introTimer);
        finishIntro();
      }
    };
    window.addEventListener('click', handleGlobalClick); 

    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      smoothScroll += (currentScroll - smoothScroll) * 0.08;
      const wh = window.innerHeight;
      const ww = window.innerWidth;
      const scrollPage = smoothScroll / wh; 
      const isMobileLayout = ww < 768; 
      
      if (!isIntroPhase) {
          let newShapeIndex = 1; 
          if (scrollPage > 0.8 && scrollPage <= 1.8) newShapeIndex = 2; 
          else if (scrollPage > 1.8 && scrollPage <= 3.2) newShapeIndex = 3; 
          else if (scrollPage > 3.2) newShapeIndex = 4; 

          if (targetShapeIndex !== newShapeIndex) {
              targetShapeIndex = newShapeIndex;
              morphPulse = 0.8; 
              shockwave = 0.5;
              targetColor = shapeColors[newShapeIndex];
          }
      }

      if (morphPulse > 0) morphPulse -= 0.015; 
      if (shockwave > 0) shockwave -= 0.03;

      pointsMaterial.color.lerp(targetColor, 0.05);

      let destroyFactor = 0;
      if (scrollPage > 0.05 && scrollPage < 0.95 && !isIntroPhase) {
          let t = (scrollPage - 0.05) / 0.9;
          destroyFactor = Math.sin(t * Math.PI); 
      }
      const dustPower = Math.pow(destroyFactor, 1.5) || 0;

      const targetShape = shapes[targetShapeIndex];
      const localMouse = mouse3D.clone().sub(mainMesh.position);

      for (let i = 0; i < positionAttribute.count; i++) {
        const targetV = targetShape[i].clone();
        const currentV = currentPositions[i];
        
        if (morphPulse > 0 && !isIntroPhase) {
           const rippleX = Math.sin(currentV.y * 0.3 - elapsedTime * 6 + i * 0.05) * morphPulse * 4;
           const rippleZ = Math.cos(currentV.x * 0.3 - elapsedTime * 6) * morphPulse * 4;
           targetV.x += rippleX;
           targetV.z += rippleZ;
        }

        currentV.lerp(targetV, particleSpeeds[i]);

        let fX = currentV.x;
        let fY = currentV.y;
        let fZ = currentV.z;

        if (dustPower > 0) {
           fX += driftOffsets[i].x * dustPower;
           fY += driftOffsets[i].y * dustPower;
           fZ += driftOffsets[i].z * dustPower;
        }

        const dist = currentV.distanceTo(localMouse);
        if (dist < 15 && !isMobileLayout && !isIntroPhase) { 
          const dir = currentV.clone().sub(localMouse).normalize();
          const force = (15 - dist) * 0.05; 
          fX += dir.x * force;
          fY += dir.y * force;
          fZ += dir.z * force;
        }
        
        const breathe = isIntroPhase ? 1 : 1 + Math.sin(elapsedTime * 1.5 + (currentV.x * 0.1)) * 0.02; 
        positionAttribute.setXYZ(i, fX * breathe, fY * breathe, fZ * breathe);
      }
      positionAttribute.needsUpdate = true;

      if (satellites[0].visible) {
          const mainPos = positionAttribute.array;
          const clonePos = cloneGeo.attributes.position.array;
          for (let i = 0; i < cloneCount; i++) {
            const mIdx = (i * cloneDensity) * 3;
            const cIdx = i * 3;
            clonePos[cIdx] = mainPos[mIdx];
            clonePos[cIdx + 1] = mainPos[mIdx + 1];
            clonePos[cIdx + 2] = mainPos[mIdx + 2];
          }
          cloneGeo.attributes.position.needsUpdate = true;
      }

      let targetPosX = 0;
      let targetPosZ = 0;

      if (isMobileLayout) {
        const fadeOut = Math.max(0, 1.0 - (scrollPage * 1.5));
        pointsMaterial.opacity = fadeOut;
        mainMesh.position.x = 0;
        const mobileScale = 0.6 - (scrollPage * 0.1);
        mainMesh.scale.set(mobileScale, mobileScale, mobileScale);
      } else {
        pointsMaterial.opacity = 1.0; 
        if (scrollPage < 0.8) {
            const smoothT = Math.min(scrollPage * scrollPage * (3 - 2 * scrollPage), 1);
            targetPosX = smoothT * 35;
        } else if (scrollPage >= 0.8 && scrollPage < 1.8) {
            targetPosX = -30;
        } else if (scrollPage >= 1.8 && scrollPage < 3.2) {
            targetPosX = 0;
            targetPosZ = -15;
        } else {
            targetPosX = 30;
            targetPosZ = 0;
        }

        mainMesh.position.x += (targetPosX - mainMesh.position.x) * 0.05;
        mainMesh.position.z += (targetPosZ - mainMesh.position.z) * 0.05;

        const scaleT = Math.min(scrollPage, 1.0);
        const currentScale = 1 - (scaleT * 0.35); 
        mainMesh.scale.set(currentScale, currentScale, currentScale);
      }

      if (satellites[0].visible) {
          const orbitSpread = Math.min(scrollPage * 1.5, 1.0); 
          const baseSatOpacity = isMobileLayout ? 0.2 : 0.6;
          const targetSatScale = 1.0 - (0.85 * orbitSpread); 
          const finalSatScale = targetSatScale + (morphPulse * 0.05 * orbitSpread);

          satellites.forEach((s, idx) => {
            s.rotation.x = mainMesh.rotation.x + (elapsedTime * (0.2 + idx * 0.1) * orbitSpread);
            s.rotation.y = mainMesh.rotation.y + (elapsedTime * (0.3 + idx * 0.1) * orbitSpread);
            s.rotation.z = mainMesh.rotation.z + (elapsedTime * (0.1 + idx * 0.1) * orbitSpread);

            s.scale.set(finalSatScale, finalSatScale, finalSatScale);
            s.scale.multiplyScalar(mainMesh.scale.x); 
            
            const angleOffset = idx * ((Math.PI * 2) / 3);
            const offsetX = Math.cos(elapsedTime * 0.5 + angleOffset) * 35 * orbitSpread;
            const offsetY = Math.sin(elapsedTime * 0.4 + angleOffset) * 30 * orbitSpread;
            const offsetZ = Math.sin(elapsedTime * 0.2 + angleOffset) * 15 * orbitSpread;

            s.position.x = mainMesh.position.x + offsetX;
            s.position.y = mainMesh.position.y + offsetY;
            s.position.z = mainMesh.position.z + offsetZ;
            
            if(!isMobileLayout) {
                satMat.opacity = Math.max(0, 1.0 - (1.0 - baseSatOpacity) * orbitSpread + (morphPulse * 0.4));
            } else {
                satMat.opacity = Math.max(0, pointsMaterial.opacity - 0.1);
            }
          });
          satMat.color.lerp(targetColor, 0.05);
      }

      if (!isIntroPhase) {
          mainMesh.rotation.x = elapsedTime * 0.05;
          mainMesh.rotation.y = elapsedTime * 0.08;
          mainMesh.rotation.z = elapsedTime * 0.04;
          mainMesh.position.y = Math.sin(elapsedTime * 0.5) * 1.5;
      } else {
          mainMesh.rotation.set(0,0,0);
          mainMesh.position.y = 0;
      }

      const mouseFactor = isMobileLayout ? 0 : 1.5;
      camera.position.x += (targetX * mouseFactor - camera.position.x) * 0.05;
      camera.position.y += (targetY * mouseFactor - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0); 

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(introTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleThreeMouseMove);
      window.removeEventListener('scroll', handleThreeScroll);
      window.removeEventListener('click', handleGlobalClick);
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      cloneGeo.dispose();
      pointsMaterial.dispose();
      satMat.dispose();
      dotTexture.dispose();
      renderer.dispose();
    };
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-stone-50 flex flex-col items-center justify-center z-50 overflow-hidden">
        <div className="relative w-64 h-64 flex items-center justify-center">
          {[...Array(24)].map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const pseudoRandomRadius = (i * 17) % 40; 
            const pseudoRandomDelay = ((i * 7) % 50) / 100; 
            const radius = 60 + pseudoRandomRadius;
            
            return (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-rose-800 rounded-full"
                initial={{ 
                  x: Math.cos(angle) * radius, 
                  y: Math.sin(angle) * radius,
                  opacity: 0, scale: 0
                }}
                animate={{ 
                  x: Math.cos(angle) * (radius * 0.3), 
                  y: Math.sin(angle) * (radius * 0.3),
                  opacity: [0, 1, 0.5],
                  scale: [0, 1.5, 1]
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: pseudoRandomDelay, ease: "easeInOut" }}
              />
            )
          })}
        </div>
        <span className="absolute mt-24 text-stone-900 font-mono text-xs tracking-[0.3em] font-bold opacity-70">INITIALIZING</span>
      </div>
    );
  }

  const groundVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const groundItem = {
    hidden: { opacity: 0, y: 150, scaleY: 1.5, rotateX: 60, z: -100 },
    show: { 
      opacity: 1, y: 0, scaleY: 1, rotateX: 0, z: 0,
      transition: { type: "spring", stiffness: 100, damping: 10, mass: 1.2 } 
    }
  };

  return (
    <div className="bg-transparent min-h-screen text-stone-600 selection:bg-rose-200 overflow-hidden font-sans">
      <style>{customStyles}</style>

      {/* --- REDESIGNED MODERN CURSOR --- */}
      <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
        <motion.div 
          className="absolute w-2 h-2 bg-rose-700 rounded-full" 
          style={{ x: cursorX, y: cursorY, marginLeft: '-4px', marginTop: '-4px' }} 
          animate={{ opacity: isHovering ? 0 : 1 }} 
          transition={{ duration: 0.15 }} 
        />
        <motion.div 
          className="absolute w-10 h-10 rounded-full flex items-center justify-center border" 
          style={{ x: ringX, y: ringY, marginLeft: '-20px', marginTop: '-20px' }} 
          animate={{ 
            scale: isHovering ? 1.5 : 1,
            backgroundColor: isHovering ? 'rgba(225, 29, 72, 0.1)' : 'transparent',
            borderColor: isHovering ? 'rgba(225, 29, 72, 0)' : 'rgba(225, 29, 72, 0.4)'
          }} 
          transition={{ duration: 0.2 }} 
        />
      </div>

      <div className="fixed inset-0 z-[-2] md:z-0 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full outline-none" />
      </div>
      
      <motion.div 
         style={{ y: dustParallax }}
         className="fixed inset-0 bg-stone-50/20 z-[-1] pointer-events-none" 
      />

      <motion.nav 
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 }
        }}
        initial="hidden"
        animate={navHidden || !showHero ? "hidden" : "visible"} 
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between transition-all duration-300 ${
          navGlass 
            ? 'bg-white/60 backdrop-blur-xl border-b border-stone-200 shadow-sm' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="text-xl sm:text-2xl font-black tracking-tighter text-stone-900 flex items-center gap-1.5 sm:gap-2 drop-shadow-sm z-50 relative">
          <Hexagon className="text-rose-700 fill-rose-700/20" size={24} strokeWidth={2.5} />
          Karmic<span className="text-rose-700">Pixels</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-bold text-stone-700">
          {['About', 'Services', 'Pricing', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-rose-800 transition-colors">
              {item}
            </a>
          ))}
        </div>
        
        <div className="flex items-center gap-4 z-50 relative">
          <a href="#contact" className="hidden sm:flex px-6 py-2 rounded-full bg-stone-900 border border-stone-800 text-white font-bold text-sm hover:bg-rose-800 hover:border-rose-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md">
            Let's Talk
          </a>
          <button 
            className="md:hidden p-2 text-stone-900 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-3xl border-b border-stone-200 shadow-2xl flex flex-col p-6 gap-4 sm:gap-6 md:hidden z-40"
            >
              {['About', 'Services', 'Pricing', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-stone-800 hover:text-rose-800 border-b border-stone-100 pb-2">
                  {item}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-3 mt-2 rounded-xl bg-rose-800 text-white font-bold shadow-lg">
                Let's Talk
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <section className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center pt-24 pb-10 overflow-hidden" style={{ perspective: "1500px" }}>
        
        <AnimatePresence>
          {showHero && (
            <motion.div 
              style={{ opacity: heroTextOpacity, rotateX, rotateY, transformStyle: "preserve-3d" }} 
              className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center w-full"
            >
              <motion.div variants={groundVariants} initial="hidden" animate="show" className="flex flex-col items-center w-full relative" style={{ transformStyle: "preserve-3d" }}>
                
                <h1 
                  className="relative z-10 text-5xl leading-[1.1] sm:text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter mb-4 flex flex-wrap justify-center gap-x-2 sm:gap-x-4 md:gap-x-6 w-full"
                  style={{ translateZ: "40px" }}
                >
                  <motion.span variants={groundItem} whileHover={{ scaleY: 1.25, scaleX: 0.9, rotate: -4 }} className="stretchy-text text-stone-900 hover:text-rose-800 transition-colors cursor-default drop-shadow-sm">Code</motion.span>
                  <motion.span variants={groundItem} whileHover={{ scaleY: 1.25, scaleX: 0.9, rotate: 4 }} className="stretchy-text text-stone-900 hover:text-amber-600 transition-colors cursor-default drop-shadow-sm">that</motion.span>
                  <motion.span variants={groundItem} className="stretchy-text w-full text-transparent bg-clip-text bg-gradient-to-r from-rose-800 via-red-700 to-amber-600 animate-shine block mt-1 md:mt-2 drop-shadow-sm">
                    feels alive.
                  </motion.span>
                </h1>

                <div className="absolute top-[45%] md:top-[50%] left-1/2 -translate-x-1/2 w-[85%] md:w-[70%] h-[40px] md:h-[80px] bg-black/30 blur-[20px] md:blur-[30px] rounded-[100%] pointer-events-none -z-10" style={{ transform: "translateX(-50%) rotateX(75deg)" }} />
                
                <motion.p 
                  variants={groundItem}
                  style={{ translateZ: "20px" }} 
                  className="text-sm sm:text-lg md:text-xl text-stone-800 mb-8 sm:mb-12 max-w-2xl mx-auto font-semibold tracking-wide bg-white/60 backdrop-blur-xl py-3 px-5 sm:py-4 sm:px-8 rounded-2xl md:rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] mt-4 md:mt-0"
                >
                  I'm <strong className="text-rose-900 font-bold">Jalu Karmdeep</strong>. I engineer high-performance, immersive digital experiences that push the boundaries of the web.
                </motion.p>
                
                <motion.div variants={groundItem} style={{ translateZ: "30px" }} className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full sm:w-auto">
                  <a href="#services" className="group px-8 py-3.5 md:py-4 w-full sm:w-auto rounded-full bg-rose-800/90 backdrop-blur-md border border-rose-400 text-white font-bold tracking-wide shadow-[0_10px_20px_rgba(159,18,57,0.3)] hover:shadow-[0_15px_30px_rgba(159,18,57,0.5)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                    View Services
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </motion.div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Section id="about" subtitle="The Architect" title="About & Expertise">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 max-w-7xl mx-auto relative">
          
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 lg:gap-8 relative z-10">
            <BentoCard delay={0.1} className="h-full flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700">
                   <Layers size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Core Arsenal</h3>
                  <p className="text-sm text-stone-600 font-medium">Mastery over the modern frontend ecosystem.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {[
                  { name: "Next.js & React", level: "98%", icon: <Code size={16} /> },
                  { name: "Three.js / WebGL", level: "85%", icon: <Hexagon size={16} /> },
                  { name: "Tailwind CSS", level: "99%", icon: <Layout size={16} /> },
                  { name: "Framer Motion", level: "90%", icon: <Sparkles size={16} /> },
                ].map((tech, i) => (
                  <div key={i} className="bg-white/80 border border-stone-100 p-4 rounded-xl flex flex-col justify-center transition-all hover:bg-white hover:shadow-md">
                    <div className="flex items-center gap-2 mb-3">
                       <span className="text-rose-700 bg-rose-50 p-1.5 rounded-lg">{tech.icon}</span>
                       <span className="text-stone-900 font-bold text-sm">{tech.name}</span>
                    </div>
                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: tech.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.1), type: "spring" }}
                        className="h-full bg-gradient-to-r from-rose-700 to-amber-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 lg:gap-8 relative z-10">
            <BentoCard delay={0.3} className="h-full flex flex-col justify-center">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-800 mb-6">
                 <Cpu size={24} />
              </div>
              <motion.h3 whileHover={{ x: 5 }} className="text-2xl lg:text-3xl font-black text-stone-900 mb-4 transition-transform">Crafting the Future Web</motion.h3>
              <p className="text-stone-600 leading-relaxed text-base lg:text-lg font-medium mb-6">
                I specialize in bridging the gap between cutting-edge design and flawless engineering. By leveraging React, Next.js, and immersive WebGL technologies, I build digital experiences that aren't just fast—they are memorable, interactive journeys.
              </p>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-sm font-bold text-stone-800"><CheckCircle2 size={16} className="text-emerald-600" /> Pixel Perfect</div>
                 <div className="flex items-center gap-2 text-sm font-bold text-stone-800"><CheckCircle2 size={16} className="text-emerald-600" /> High Performance</div>
              </div>
            </BentoCard>
          </div>
        </div>
      </Section>

      <Section id="services" subtitle="Capabilities" title="What I Deliver">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-7xl mx-auto relative z-10">
          {[
            { icon: <Monitor size={24} />, title: "Digital Experiences", desc: "Award-winning portfolio and business websites that elevate your brand identity with buttery-smooth animations." },
            { icon: <Hexagon size={24} />, title: "3D & WebGL", desc: "Immersive, interactive 3D elements using Three.js and React Fiber that make users stop and stare." },
            { icon: <Layout size={24} />, title: "Interface Architecture", desc: "Pixel-perfect, accessible, and responsive UI/UX design built meticulously on scalable design systems." }
          ].map((srv, i) => (
            <BentoCard key={i} delay={i * 0.2} className="flex flex-col h-full items-start group">
              <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-2xl flex items-center justify-center text-rose-800 mb-6 group-hover:scale-110 group-hover:bg-rose-800 group-hover:text-white transition-all duration-300 shadow-sm">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{srv.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed font-medium">{srv.desc}</p>
            </BentoCard>
          ))}
        </div>
      </Section>

      <Section id="showcase" subtitle="Precision" title="Interface Showcase">
        <div className="max-w-7xl mx-auto relative z-10">
          <BentoCard className="p-2 sm:p-4 border-stone-200/50">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch min-h-[450px] lg:h-[600px]">
              <div className="lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar snap-x p-2">
                {[
                  { id: 'dashboard', icon: <PieChart size={18}/>, label: 'SaaS Analytics' },
                  { id: 'ecommerce', icon: <ShoppingBag size={18}/>, label: 'Commerce OS' },
                  { id: 'landing', icon: <Globe size={18}/>, label: 'Marketing Page' },
                ].map((tab, i) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveUI(tab.id)}
                    className={`snap-start whitespace-nowrap flex-shrink-0 flex items-center gap-3 p-4 rounded-xl transition-all duration-300 text-left font-bold ${
                      activeUI === tab.id 
                        ? 'bg-stone-900 text-white shadow-md lg:translate-x-2' 
                        : 'bg-stone-100/50 text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                  >
                    {tab.icon}
                    <span className="text-sm tracking-wide">{tab.label}</span>
                  </button>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="lg:w-3/4 flex-1 bg-white border border-stone-200 rounded-xl overflow-hidden relative shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex items-center justify-center min-h-[350px]"
              >
                <div className="absolute top-0 left-0 w-full h-10 bg-stone-50 border-b border-stone-200 flex items-center px-4 gap-2 z-20">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <div className="mx-auto text-[10px] lg:text-xs font-mono text-stone-400 flex items-center gap-2">
                     <Monitor size={12} /> preview.{activeUI}.app
                  </div>
                </div>
                
                <div className="w-full h-full pt-10 bg-stone-50/50 overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    {activeUI === 'dashboard' && (
                      <motion.div key="dash" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.3}} className="w-full h-full p-4 lg:p-8 flex flex-col gap-4 lg:gap-6 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                          <h2 className="text-xl lg:text-2xl font-black text-stone-900">Platform Overview</h2>
                        </div>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6">
                           {[
                             { title: "Total Revenue", val: "$124,500", inc: "+24%", icon: <DollarSign size={16} /> },
                             { title: "Active Users", val: "8,234", inc: "+12%", icon: <Users size={16} /> },
                             { title: "System Load", val: "94%", inc: "Stable", icon: <Activity size={16} />, emerald: true },
                           ].map((stat, i) => (
                             <div key={i} className={`bg-white rounded-2xl border border-stone-100 p-5 shadow-sm flex flex-col gap-2 ${i === 2 ? 'hidden sm:flex' : ''}`}>
                               <div className="flex justify-between items-center text-stone-500">
                                 <span className="text-xs font-bold uppercase tracking-wider">{stat.title}</span>
                                 <span className={stat.emerald ? "text-emerald-500" : "text-rose-600"}>{stat.icon}</span>
                               </div>
                               <div className="text-2xl lg:text-3xl font-black text-stone-900">{stat.val}</div>
                               <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 w-max px-2 py-1 rounded-md">{stat.inc}</div>
                             </div>
                           ))}
                        </div>
                        
                        <div className="flex-1 min-h-[150px] bg-white rounded-2xl border border-stone-100 p-5 lg:p-6 flex flex-col shadow-sm">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-6">Traffic Analytics</h3>
                          <div className="w-full flex-1 flex items-end gap-2 px-2">
                             {[40, 70, 45, 90, 65, 85, 30, 50, 80, 60].map((h, i) => (
                               <div key={i} className="flex-1 group relative flex justify-center h-full items-end">
                                  <div className="w-full bg-stone-100 rounded-t-md group-hover:bg-rose-600 transition-colors duration-300 relative" style={{height: `${h}%`}}>
                                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                       {h}k
                                     </div>
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeUI === 'ecommerce' && (
                      <motion.div key="eco" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.3}} className="w-full h-full p-4 lg:p-8 overflow-y-auto">
                         <div className="flex justify-between items-center mb-6 pb-4 border-b border-stone-200">
                          <h2 className="text-xl font-black text-stone-900 tracking-tight">SHOP<span className="text-rose-800">AURA</span></h2>
                          <div className="flex gap-4 text-xs font-bold text-stone-500">
                            <span className="text-stone-900 border-b-2 border-stone-900 pb-1">New Arrivals</span>
                            <span>Best Sellers</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                          {[
                            { n: "Aero Sneakers", p: "$120", c: "from-rose-100 to-red-50" },
                            { n: "Chronograph", p: "$250", c: "from-stone-200 to-stone-300" },
                            { n: "Minimal Bag", p: "$85", c: "from-amber-100 to-orange-50" },
                          ].map((item, i) => (
                            <div key={i} className="group cursor-pointer bg-white p-3 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                              <div className={`w-full aspect-square rounded-xl mb-4 bg-gradient-to-br ${item.c} relative overflow-hidden flex items-center justify-center`}>
                                 <ShoppingBag size={32} className="text-black/10 absolute" />
                              </div>
                              <h3 className="font-bold text-stone-900 text-sm">{item.n}</h3>
                              <p className="text-stone-500 font-bold text-xs">{item.p}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeUI === 'landing' && (
                       <motion.div key="land" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.3}} className="w-full h-full relative flex flex-col overflow-hidden bg-white">
                          <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[120%] bg-gradient-to-br from-rose-50 via-white to-amber-50 pointer-events-none" />
                          <div className="w-full p-4 lg:p-6 flex justify-between items-center relative z-10 border-b border-stone-100">
                            <div className="font-black text-lg text-stone-900 tracking-tighter">SaaS<span className="text-rose-700">Flow</span></div>
                            <button className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded-full shadow-md">Get Started</button>
                          </div>
                          <div className="flex-1 flex flex-col items-center justify-center text-center px-6 relative z-10">
                            <span className="text-rose-700 font-bold text-[10px] tracking-widest uppercase bg-rose-50 px-3 py-1 rounded-full mb-4">Version 2.0 Live</span>
                            <h1 className="text-3xl md:text-5xl font-black text-stone-900 leading-[1.1] mb-4 max-w-lg">
                              Automate your entire workflow.
                            </h1>
                            <p className="text-stone-600 font-medium max-w-md mx-auto mb-8 text-sm">
                              The all-in-one workspace that helps your team stay aligned and hit goals consistently. No code required.
                            </p>
                            <div className="flex gap-4">
                              <button className="px-6 py-3 bg-rose-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-rose-700/30 hover:scale-105 transition-transform">Start Free Trial</button>
                              <button className="px-6 py-3 bg-white text-stone-900 border border-stone-200 text-sm font-bold rounded-xl shadow-sm hover:bg-stone-50 transition-colors">Documentation</button>
                            </div>
                          </div>
                       </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </BentoCard>
        </div>
      </Section>

      <Section id="pricing" subtitle="Investment" title="Pricing Models">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
          {[
            { name: "Starter", price: "₹1500", desc: "Essential digital presence.", features: ["Single Landing Page", "Responsive Design", "Basic SEO", "Contact Form"] },
            { name: "Professional", price: "₹3500", desc: "For growing businesses.", features: ["Up to 5 Pages", "CMS Integration", "Custom UI/UX", "High Performance"], highlight: true },
            { name: "Enterprise", price: "₹7500", desc: "Total digital dominance.", features: ["Unlimited Scalability", "WebGL / 3D Assets", "E-Commerce Setup", "Custom Web App"] }
          ].map((plan, i) => (
            <BentoCard key={i} delay={i * 0.1} className={`flex flex-col ${plan.highlight ? 'border-rose-300 bg-rose-50/50 scale-100 sm:scale-105 z-10 shadow-[0_20px_50px_rgba(159,18,57,0.15)] ring-1 ring-rose-500/20' : 'bg-white/80'}`}>
              {plan.highlight && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-rose-700 to-amber-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm uppercase tracking-wider">
                      Most Popular
                  </div>
              )}
              <h3 className="text-base lg:text-lg font-bold text-stone-500 mb-2 uppercase tracking-wide">{plan.name}</h3>
              <div className="text-4xl lg:text-5xl font-black text-stone-900 mb-4 tracking-tight">{plan.price}</div>
              <p className="text-xs lg:text-sm font-medium text-stone-600 mb-8 border-b border-stone-200/60 pb-6">{plan.desc}</p>
              <ul className="space-y-4 flex-1 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-bold text-stone-700">
                    <CheckCircle2 size={18} className={plan.highlight ? "text-rose-600" : "text-stone-400"} /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3.5 lg:py-4 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${plan.highlight ? 'bg-stone-900 text-white shadow-xl shadow-stone-900/20 hover:-translate-y-1' : 'bg-white text-stone-900 border border-stone-200 hover:border-stone-400 hover:bg-stone-50'}`}>
                Select Plan <ArrowRight size={16} />
              </button>
            </BentoCard>
          ))}
        </div>
      </Section>

      <section id="contact" className="py-20 md:py-32 lg:py-40 relative z-10 bg-white border-t border-stone-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-rose-100/50 to-transparent blur-[80px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div variants={{hidden:{opacity:0},show:{opacity:1, transition:{staggerChildren:0.1}}}} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-stone-900 mb-6 tracking-tighter">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-800 to-amber-600 animate-shine">Launch?</span>
            </h2>
            <motion.p variants={{hidden:{opacity:0, y:20},show:{opacity:1,y:0}}} className="text-base sm:text-lg lg:text-xl font-medium text-stone-600 mb-12 max-w-xl mx-auto">
              Whether you need a cutting-edge portfolio, a scalable SaaS platform, or an immersive 3D experience, I'm ready to build it.
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            <a href="mailto:webdevkd000@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-stone-900 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              <Mail size={18} /> webdevkd000@gmail.com
            </a>
            <a href="tel:+918799632492" className="flex items-center justify-center gap-3 px-8 py-4 bg-white border border-stone-200 text-stone-900 text-sm font-bold rounded-full hover:border-stone-400 hover:bg-stone-50 transition-all shadow-sm">
              <Phone size={18} /> +91 8799632492
            </a>
          </motion.div>
          
          <motion.form 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left p-6 sm:p-8 lg:p-10 bg-stone-50/50 border border-stone-200 rounded-3xl shadow-sm" 
            onSubmit={e => e.preventDefault()}
          >
            <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Your Name</label>
                <input type="text" placeholder="John Doe" className="bg-white border border-stone-200 rounded-xl px-4 py-3.5 text-stone-900 text-sm font-medium focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all w-full shadow-sm" />
            </div>
            <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Email Address</label>
                <input type="email" placeholder="john@company.com" className="bg-white border border-stone-200 rounded-xl px-4 py-3.5 text-stone-900 text-sm font-medium focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all w-full shadow-sm" />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Project Details</label>
                <textarea placeholder="Tell me about your vision..." rows={5} className="bg-white border border-stone-200 rounded-xl px-4 py-3.5 text-stone-900 text-sm font-medium focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all w-full resize-none shadow-sm" />
            </div>
            <button className="sm:col-span-2 bg-rose-700 text-white py-4 rounded-xl text-sm font-bold shadow-lg shadow-rose-700/30 hover:bg-rose-800 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-2">
              Send Message <Send size={16} />
            </button>
          </motion.form>
        </div>
      </section>

      {/* Floating Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {chatOpen && <ChatbotWidget key="chatbot" onClose={() => setChatOpen(false)} />}
        </AnimatePresence>
        {!chatOpen && (
          <motion.button 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 bg-stone-900 text-white rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:bg-rose-800 transition-colors"
          >
            <MessageSquare size={22} />
          </motion.button>
        )}
      </div>

      <footer className="py-8 text-center text-stone-500 font-bold text-xs border-t border-stone-200 bg-stone-50 relative z-10">
        <p>© {new Date().getFullYear()} KarmicPixels. Crafted by Jalu Karmdeep.</p>
      </footer>
    </div>
  );
}

// --- MINIMAL CHATBOT COMPONENT ---
const ChatbotWidget = ({ onClose }) => {
  const [messages, setMessages] = useState([{ text: "Hello. Ask me about pricing, services, or contact info.", isBot: true }]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if(!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');

    setTimeout(() => {
      let reply = "Please email webdevkd000@gmail.com for specific details.";
      const lower = userMsg.toLowerCase();
      if(lower.includes('price') || lower.includes('cost')) reply = "Plans start at ₹1500 (Starter), ₹3500 (Pro), and ₹7500 (Elite).";
      else if (lower.includes('contact') || lower.includes('phone')) reply = "Reach Jalu at 8799632492 or webdevkd000@gmail.com.";
      else if (lower.includes('service') || lower.includes('build')) reply = "I specialize in High-End Portfolios, 3D/WebGL experiences, and scalable Business sites.";
      
      setMessages(prev => [...prev, { text: reply, isBot: true }]);
    }, 500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="absolute bottom-20 right-0 w-[calc(100vw-3rem)] max-w-[320px] bg-white border border-stone-200 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col h-96"
    >
      <div className="bg-stone-50 border-b border-stone-200 p-4 flex justify-between items-center text-stone-900">
        <div className="flex items-center gap-2 font-bold text-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
          System Assistant
        </div>
        <button onClick={onClose} className="text-stone-400 hover:text-stone-900 transition-colors"><X size={18} /></button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-transparent">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[85%] p-3 text-sm font-bold rounded-2xl shadow-sm ${m.isBot ? 'bg-stone-100 border border-stone-200 text-stone-800 rounded-tl-sm' : 'bg-rose-800 text-white rounded-tr-sm'}`}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 border-t border-stone-200 bg-stone-50 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..." 
          className="flex-1 bg-white border border-stone-200 rounded-xl px-4 py-2 text-sm text-stone-900 font-bold focus:outline-none focus:border-rose-500 transition-all shadow-inner"
        />
        <button type="submit" className="bg-stone-900 text-white p-2 rounded-xl hover:bg-rose-800 transition-all shadow-md">
          <Send size={16} />
        </button>
      </form>
    </motion.div>
  );
};