import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsData } from '../data/projects';

const ProjectDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projectsData.find(p => p.id === Number(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryMode, setGalleryMode] = useState<'slideshow' | 'gallery'>('slideshow');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);
  const currentImage = project?.images[currentImageIndex];
  const isLightboxOpen = lightboxIndex !== null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    setCurrentImageIndex(0);
    setGalleryMode('slideshow');
    setLightboxIndex(null);
  }, [id]);

  useEffect(() => {
    if (!isLightboxOpen || !project) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = 'hidden';
    lightboxCloseButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((index) => index === null ? null : (index + 1) % project.images.length);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((index) => index === null
          ? null
          : (index - 1 + project.images.length) % project.images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isLightboxOpen, project]);

  useEffect(() => {
    if (!project || project.images.length <= 1 || galleryMode !== 'slideshow') return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // 3 seconds auto next
    
    return () => clearInterval(interval);
  }, [galleryMode, project]);

  useEffect(() => {
    if (!project || project.images.length <= 1 || galleryMode !== 'slideshow') return;

    const nextImageIndex = (currentImageIndex + 1) % project.images.length;
    const nextImage = new Image();
    nextImage.src = project.images[nextImageIndex];
  }, [currentImageIndex, galleryMode, project]);

  const nextImage = () => {
    if (!project) return;
    setCurrentImageIndex((prevIndex) => 
      prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    if (!project) return;
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
    );
  };

  if (!project) {
    return (
      <div style={{ paddingTop: '8rem', textAlign: 'center', minHeight: '60vh' }}>
        <h2 className="title">Project Not Found</h2>
        <p style={{marginTop: '2rem'}}><Link to="/projects" className="read-more-btn" style={{display: 'inline-block'}}>Back to Projects</Link></p>
      </div>
    );
  }

  return (
    <div className="project-details-page" style={{ paddingTop: '6rem', minHeight: '80vh', backgroundColor: 'var(--bg-color)' }}>
      {/* Detail Hero Section */}
      <section className="hero hero--details" style={{paddingTop: '2rem', paddingBottom: '4rem'}}>
        <div className="hero-content">
          <button onClick={() => navigate(-1)} style={{marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>&larr; Go Back</button>
          <p className="subtitle">{project.category}</p>
          <h1 className="title" style={{fontSize: '3rem', marginBottom: '1rem'}}>{project.name}</h1>
          <p style={{color: 'var(--text-primary)', fontWeight: '500', marginBottom: '2rem'}}>Role: {project.role}</p>
          <p className="description" style={{maxWidth: '600px', fontSize: '1.1rem', color: '#ccc'}}>
            {project.fullDescription}
          </p>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="read-more-btn" style={{display: 'inline-block', marginTop: '1rem'}}>VISIT PROJECT</a>
          )}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="story story--details" style={{flexDirection: 'column', alignItems: 'flex-start', paddingBottom: '6rem'}}>
        <div className="project-gallery-header">
          <h2 className="title">GALLERY</h2>
          <div className="project-gallery-mode" role="group" aria-label="Gallery view mode">
            <button
              type="button"
              aria-pressed={galleryMode === 'slideshow'}
              className={galleryMode === 'slideshow' ? 'is-active' : ''}
              onClick={() => setGalleryMode('slideshow')}
            >
              Slideshow
            </button>
            <button
              type="button"
              aria-pressed={galleryMode === 'gallery'}
              className={galleryMode === 'gallery' ? 'is-active' : ''}
              onClick={() => setGalleryMode('gallery')}
            >
              Gallery
            </button>
          </div>
        </div>

        {galleryMode === 'slideshow' ? (
          <div className="project-slideshow">
            <div className="project-slideshow-stage">
              {currentImage && (
                <>
                  <div className="project-slideshow-backdrop" style={{ backgroundImage: `url("${currentImage}")` }} aria-hidden="true" />
                  <img
                    className="project-slideshow-image"
                    src={currentImage}
                    alt={`${project.name} preview ${currentImageIndex + 1}`}
                    loading="eager"
                    decoding="async"
                  />
                </>
              )}
              {project.images.length > 1 && (
                <>
                  <button className="project-slideshow-arrow is-previous" type="button" onClick={prevImage} aria-label="Previous image">
                    &#10094;
                  </button>
                  <button className="project-slideshow-arrow is-next" type="button" onClick={nextImage} aria-label="Next image">
                    &#10095;
                  </button>
                </>
              )}
            </div>
            {project.images.length > 1 && (
              <div className="project-slideshow-footer">
                <span>{String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}</span>
                <div className="project-slideshow-dots" aria-label="Choose slideshow image">
                  {project.images.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={currentImageIndex === index ? 'is-active' : ''}
                      onClick={() => setCurrentImageIndex(index)}
                      aria-label={`Go to image ${index + 1}`}
                      aria-current={currentImageIndex === index ? 'true' : undefined}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="project-gallery-grid">
            {project.images.map((image, index) => (
              <button
                className="project-gallery-tile"
                key={image}
                type="button"
                onClick={() => {
                  setCurrentImageIndex(index);
                  setLightboxIndex(index);
                }}
                aria-label={`View image ${index + 1} fullscreen`}
              >
                <img src={image} alt={`${project.name} gallery image ${index + 1}`} loading="lazy" decoding="async" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        )}
      </section>
      {lightboxIndex !== null && project.images[lightboxIndex] && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} image viewer`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            ref={lightboxCloseButtonRef}
            className="project-lightbox-close"
            type="button"
            aria-label="Close fullscreen image"
            onClick={() => setLightboxIndex(null)}
          >
            &times;
          </button>
          {project.images.length > 1 && (
            <button
              className="project-lightbox-arrow is-previous"
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((index) => index === null ? null : (index - 1 + project.images.length) % project.images.length);
              }}
            >
              &#10094;
            </button>
          )}
          <figure className="project-lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img
              src={project.images[lightboxIndex]}
              alt={`${project.name} gallery image ${lightboxIndex + 1}`}
              decoding="async"
            />
            <figcaption>{String(lightboxIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}</figcaption>
          </figure>
          {project.images.length > 1 && (
            <button
              className="project-lightbox-arrow is-next"
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((index) => index === null ? null : (index + 1) % project.images.length);
              }}
            >
              &#10095;
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetailsPage;
