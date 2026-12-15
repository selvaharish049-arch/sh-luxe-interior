import React, { useState, useRef, useEffect } from 'react';
import { handleCardTiltMove, handleCardTiltLeave, useScrollReveal } from '../utils/luxury3D';
import './CarpentryToolsShowcase.css';

import poster1 from '../assets/ab.webp';
import poster2 from '../assets/d0.jpg';
import poster3 from '../assets/d6.jpg';
import poster4 from '../assets/q1.png';
import poster5 from '../assets/t1.jpg';
import poster6 from '../assets/d1.jpg';
import poster7 from '../assets/k1.webp';
import poster8 from '../assets/d5.jpg';

const CARPENTRY_TOOLS = [
  {
    id: 'electric-drill',
    name: 'Electric Drill',
    badge: 'PRECISION BORING',
    spec: 'Brushless 20V Torque · Dowel & Concealed Hinge Jig',
    description: 'High-torque brushless boring for precision concealed hinges, shelf pins, and mortise joinery without tear-out.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/a/af/Making_and_using_two_types_%28sawed_and_drilled%29_Swedish_torches_in_K%C3%B5rvemaa%2C_Estonia_%28September_2022%29.webm/Making_and_using_two_types_%28sawed_and_drilled%29_Swedish_torches_in_K%C3%B5rvemaa%2C_Estonia_%28September_2022%29.webm.480p.vp9.webm',
    poster: poster1
  },
  {
    id: 'circular-saw',
    name: 'Circular Saw',
    badge: 'TIMBER SIZING',
    spec: 'Carbide-Tipped 60T Blade · Laser Rip Guide',
    description: 'Clean, splinter-free straight rip cuts and bevel miters across seasoned teak, sheesham, and BWP 710 marine plywood.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/2012_-_Power_Carving_A_Pole_With_A_Circular_Hand_Saw_Two.webm/2012_-_Power_Carving_A_Pole_With_A_Circular_Hand_Saw_Two.webm.480p.vp9.webm',
    poster: poster2
  },
  {
    id: 'wood-planer',
    name: 'Wood Planer',
    badge: 'SURFACE FINISHING',
    spec: 'Micro-Depth Adjustment · Mirror-Smooth Chamfer',
    description: 'Levels raw hardwood planks to millimeter tolerances, preparing silky grain surfaces for matte and high-gloss PU coatings.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Carpentry_02.ogv/Carpentry_02.ogv.480p.vp9.webm',
    poster: poster3
  },
  {
    id: 'jigsaw',
    name: 'Jigsaw',
    badge: 'CURVED & JAALI CUTS',
    spec: 'Variable Orbital Stroke · Fine Scroll Precision',
    description: 'Crafts intricate curves, recessed lighting cutouts, and decorative MDF jaali partitions with tight radius control.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8b/Artes%C3%A0_treballant_amb_serra_de_calar_a_pedals.webm/Artes%C3%A0_treballant_amb_serra_de_calar_a_pedals.webm.480p.vp9.webm',
    poster: poster4
  },
  {
    id: 'hand-saw',
    name: 'Hand Saw',
    badge: 'ARTISAN JOINERY',
    spec: 'Tempered Steel Teeth · Dovetail & Tenon Kerf',
    description: 'Used by master carpenters for fine dovetails, custom tenons, and delicate trim fitting during on-site installation.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Carpentry_03.ogv/Carpentry_03.ogv.480p.vp9.webm',
    poster: poster5
  },
  {
    id: 'measuring-tools',
    name: 'Measuring Tools',
    badge: 'LASER & CALIPER CALIBRATION',
    spec: '±0.5mm Laser Measure · Machined Try Square',
    description: 'Every wall angle, alcove, and cabinet carcass is calibrated using digital laser distance meters and steel squares.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Video_of_making_of_log_furniture_cutting_a_bar_stool_from_a_log.webm/Video_of_making_of_log_furniture_cutting_a_bar_stool_from_a_log.webm.480p.vp9.webm',
    poster: poster6
  },
  {
    id: 'woodworking-machines',
    name: 'Woodworking Machines',
    badge: 'FACTORY BAND SAW & CNC',
    spec: 'Industrial Band Saw · Precision Blade Honing',
    description: 'Heavy-duty workshop band saws and blade-sharpening stations deliver factory-grade repeatability across modular units.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Scheppach_Basato_5-4_band_saw.webm/Scheppach_Basato_5-4_band_saw.webm.480p.vp9.webm',
    poster: poster7
  },
  {
    id: 'carpenter-hand-tools',
    name: 'Carpenter Hand Tools',
    badge: 'LATHE & CHISEL CRAFT',
    spec: 'Bevel-Edge Chisels · Turned Wood Detailing',
    description: 'Hand-forged chisels, mallets, and turning lathes sculpt bespoke table legs, temple pillars, and heirloom door reliefs.',
    videoUrl: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3e/Recreated_historical_Latheswork.webm/Recreated_historical_Latheswork.webm.480p.vp9.webm',
    poster: poster8
  }
];

const CarpentryToolsShowcase = () => {
  const [sectionRef, isRevealed] = useScrollReveal(0.08);
  const [activeToolId, setActiveToolId] = useState(CARPENTRY_TOOLS[1].id);
  const [isFeaturedPlaying, setIsFeaturedPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [featuredVideoError, setFeaturedVideoError] = useState(false);
  const [playingCardId, setPlayingCardId] = useState(null);
  const [failedCards, setFailedCards] = useState({});

  const featuredVideoRef = useRef(null);
  const cardVideoRefs = useRef({});

  const activeTool = CARPENTRY_TOOLS.find((t) => t.id === activeToolId) || CARPENTRY_TOOLS[0];

  // Pause featured video when section leaves viewport; auto-start softly when visible on desktop
  useEffect(() => {
    const vid = featuredVideoRef.current;
    if (!vid) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isRevealed && !prefersReduced && !featuredVideoError) {
      vid.play().then(() => setIsFeaturedPlaying(true)).catch(() => setIsFeaturedPlaying(false));
    }
  }, [isRevealed, activeToolId, featuredVideoError]);

  const handleSelectTool = (tool) => {
    setActiveToolId(tool.id);
    setFeaturedVideoError(false);
    setIsFeaturedPlaying(true);
  };

  const toggleFeaturedPlay = () => {
    const vid = featuredVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsFeaturedPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsFeaturedPlaying(false);
    }
  };

  const toggleFeaturedMute = () => {
    const vid = featuredVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const toggleCardVideo = (e, toolId) => {
    e.stopPropagation();
    const vid = cardVideoRefs.current[toolId];
    if (!vid) return;

    if (playingCardId === toolId && !vid.paused) {
      vid.pause();
      setPlayingCardId(null);
    } else {
      // Pause any previously playing card video
      if (playingCardId && cardVideoRefs.current[playingCardId]) {
        cardVideoRefs.current[playingCardId].pause();
      }
      vid.play().then(() => setPlayingCardId(toolId)).catch(() => {});
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`carpentry-showcase-section reveal-section ${isRevealed ? 'is-revealed' : ''}`}
      id="workshop-tools"
    >
      <div className="carpentry-showcase-inner">
        {/* Section Header */}
        <div className="carpentry-header-block">
          <span className="carpentry-eyebrow">INSIDE THE LUXE WORKSHOP</span>
          <h2 className="carpentry-main-heading">Precision Carpentry &amp; Live Tool Craftsmanship</h2>
          <p className="carpentry-sub-lead">
            Explore the live workshop machinery and artisanal hand tools behind every custom modular kitchen, wardrobe, and solid-wood centerpiece.
          </p>
        </div>

        {/* Featured Live Workshop Cinema Stage */}
        <div className="carpentry-stage-card luxury-3d-tilt">
          <div className="carpentry-stage-media">
            {isRevealed && !featuredVideoError ? (
              <video
                ref={featuredVideoRef}
                key={activeTool.videoUrl}
                className="carpentry-stage-video"
                src={activeTool.videoUrl}
                poster={activeTool.poster}
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                onError={() => {
                  setFeaturedVideoError(true);
                  setIsFeaturedPlaying(false);
                }}
              />
            ) : (
              <img src={activeTool.poster} alt={activeTool.name} className="carpentry-stage-video" loading="lazy" />
            )}
            <div className="carpentry-stage-vignette" />

            <div className="carpentry-stage-controls">
              <button
                type="button"
                className="stage-control-btn"
                onClick={toggleFeaturedPlay}
                aria-label={isFeaturedPlaying ? 'Pause workshop video' : 'Play workshop video'}
              >
                {isFeaturedPlaying ? '❚❚ Pause Video' : '▶ Play Live Video'}
              </button>
              <button
                type="button"
                className="stage-control-btn secondary"
                onClick={toggleFeaturedMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? '🔇 Muted' : '🔊 Sound On'}
              </button>
            </div>
          </div>

          <div className="carpentry-stage-info">
            <span className="stage-tool-badge">{activeTool.badge}</span>
            <h3 className="stage-tool-title">{activeTool.name}</h3>
            <p className="stage-tool-spec">{activeTool.spec}</p>
            <p className="stage-tool-desc">{activeTool.description}</p>
            <div className="stage-tool-pills">
              {CARPENTRY_TOOLS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`stage-pill-selector ${t.id === activeTool.id ? 'active' : ''}`}
                  onClick={() => handleSelectTool(t)}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 8 Interactive 3D Tool Showcase Cards */}
        <div className="carpentry-tools-grid">
          {CARPENTRY_TOOLS.map((tool) => {
            const isCardPlaying = playingCardId === tool.id;
            const isActive = activeTool.id === tool.id;
            const hasFailed = !!failedCards[tool.id];

            return (
              <div
                key={tool.id}
                className={`carpentry-tool-card luxury-3d-tilt ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectTool(tool)}
                onMouseMove={handleCardTiltMove}
                onMouseLeave={handleCardTiltLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectTool(tool);
                  }
                }}
              >
                <div className="tool-media-box">
                  {isRevealed && !hasFailed ? (
                    <video
                      ref={(el) => {
                        cardVideoRefs.current[tool.id] = el;
                      }}
                      className="tool-card-video"
                      src={tool.videoUrl}
                      poster={tool.poster}
                      muted
                      loop
                      playsInline
                      preload="none"
                      onError={() => setFailedCards((prev) => ({ ...prev, [tool.id]: true }))}
                    />
                  ) : (
                    <img src={tool.poster} alt={tool.name} className="tool-card-video" loading="lazy" />
                  )}

                  <div className="tool-media-overlay">
                    <span className="tool-card-tag">{tool.badge}</span>
                    {!hasFailed && (
                      <button
                        type="button"
                        className="tool-play-toggle"
                        onClick={(e) => toggleCardVideo(e, tool.id)}
                        aria-label={isCardPlaying ? `Pause ${tool.name} video` : `Play ${tool.name} video`}
                      >
                        {isCardPlaying ? '❚❚' : '▶'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="tool-card-content">
                  <h4 className="tool-card-title">{tool.name}</h4>
                  <p className="tool-card-spec">{tool.spec}</p>
                  <p className="tool-card-desc">{tool.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CarpentryToolsShowcase;
