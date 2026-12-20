
import React from 'react';
import styled from 'styled-components';
import projects from '../data/projectsData';

// Individual project card
const ProjectCard = ({ project }) => {
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [galleryOpen, setGalleryOpen] = React.useState(false);

  const hasGallery =
    Array.isArray(project.gallery) && project.gallery.length > 0;

  const nextImage = (e) => {
    e?.stopPropagation();

    setCurrentIdx((prev) => (prev + 1) % project.gallery.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();

    setCurrentIdx(
      (prev) =>
        (prev - 1 + project.gallery.length) % project.gallery.length
    );
  };

  const closeGallery = (e) => {
    e?.stopPropagation();
    setGalleryOpen(false);
  };

  // Close popup with Escape and navigate with arrow keys
  React.useEffect(() => {
    if (!galleryOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setGalleryOpen(false);
      }

      if (e.key === 'ArrowRight') {
        nextImage();
      }

      if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [galleryOpen]);

  const WrapperTag = project.link ? 'a' : 'div';

  const wrapperProps = project.link
    ? {
        href: project.link,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': `View ${project.description}`,
      }
    : {};

  return (
    <>
      <ProjectBlock>
        <ImageCard>
          <ProjectImage
            src={project.image}
            alt={project.description}
            loading="lazy"
          />

          <Overlay>
            {hasGallery ? (
              <OverlayButton
                type="button"
                onClick={() => {
                  setCurrentIdx(0);
                  setGalleryOpen(true);
                }}
              >
                View Images ↗
              </OverlayButton>
            ) : (
              <WrapperTag {...wrapperProps} className="project-link">
                <OverlayButton as="span">
                  View Project ↗
                </OverlayButton>
              </WrapperTag>
            )}
          </Overlay>
        </ImageCard>

        <ProjectInfo>
          <strong>{project.title}</strong>
          {' - '}
          {project.description}
        </ProjectInfo>
      </ProjectBlock>

      {/* Image Gallery Popup */}
      {galleryOpen && (
        <GalleryBackdrop onClick={closeGallery}>
          <GalleryModal
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} image gallery`}
          >
            <CloseButton
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              ✕
            </CloseButton>

            <GalleryTitle>{project.title}</GalleryTitle>

            <GalleryContent>
              <GalleryArrow
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
              >
                ❮
              </GalleryArrow>

              <GalleryMainImage
                src={project.gallery[currentIdx]}
                alt={`${project.title} image ${currentIdx + 1}`}
              />

              <GalleryArrow
                type="button"
                onClick={nextImage}
                aria-label="Next image"
              >
                ❯
              </GalleryArrow>
            </GalleryContent>

            <GalleryCounter>
              {currentIdx + 1} / {project.gallery.length}
            </GalleryCounter>

            {/* Image thumbnails */}
            <ThumbnailContainer>
              {project.gallery.map((image, index) => (
                <Thumbnail
                  key={index}
                  type="button"
                  $active={currentIdx === index}
                  onClick={() => setCurrentIdx(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-current={currentIdx === index ? 'true' : undefined}
                >
                  <ThumbnailImage
                    src={image}
                    alt=""
                  />
                </Thumbnail>
              ))}
            </ThumbnailContainer>
          </GalleryModal>
        </GalleryBackdrop>
      )}
    </>
  );
};

// Main Projects Section
const Projects = () => {
  return (
    <Container id="projects">
      <SectionTitle>Personal Projects</SectionTitle>

      <ProjectWrapper>
        {projects.map((project, index) => (
          <ProjectCard
            project={project}
            key={project.id || index}
          />
        ))}
      </ProjectWrapper>
    </Container>
  );
};

export default Projects;

// ===================================
// MAIN STYLES
// ===================================

const Container = styled.section`
  min-height: 100vh;
  background: linear-gradient(135deg, #0b1d3a, #0f3d2e);
  color: white;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 80px clamp(5%, 8vw, 12%);
`;

const SectionTitle = styled.h1`
  font-size: clamp(28px, 3.5vw, 42px);
  margin-bottom: clamp(36px, 5vw, 60px);
  text-align: center;
`;

const ProjectWrapper = styled.div`
  width: 100%;
  max-width: 1000px;

  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, 280px), 1fr)
  );

  gap: clamp(24px, 3vw, 40px);
`;

const ProjectBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  min-width: 0;
`;

const ImageCard = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;

  border-radius: 18px;
  overflow: hidden;

  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);

  cursor: pointer;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
  }
`;

const ProjectImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;

  transition: filter 0.25s ease;

  ${ImageCard}:hover & {
    filter: brightness(0.45);
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  opacity: 0;
  visibility: hidden;

  transition:
    opacity 0.25s ease,
    visibility 0.25s ease;

  ${ImageCard}:hover & {
    opacity: 1;
    visibility: visible;
  }

  @media (hover: none) {
    opacity: 1;
    visibility: visible;
  }
`;

const OverlayButton = styled.button`
  display: inline-block;

  padding: 12px 24px;

  color: white;
  font-size: 16px;
  font-weight: 600;

  background: rgba(0, 0, 0, 0.45);
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  border-radius: 8px;

  cursor: pointer;
  text-decoration: none;

  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }
`;

const ProjectInfo = styled.p`
  font-size: clamp(14px, 1.3vw, 18px);
  color: #cfd8bc;
  line-height: 1.5;

  strong {
    color: white;
    font-weight: 600;
  }
`;

// ===================================
// GALLERY POPUP STYLES
// ===================================

const GalleryBackdrop = styled.div`
  position: fixed;
  inset: 0;

  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(8px);

  animation: backdropFade 0.25s ease;

  @keyframes backdropFade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const GalleryModal = styled.div`
  position: relative;

  width: 100%;
  max-width: 1100px;
  max-height: 90vh;

  padding: 30px;

  display: flex;
  flex-direction: column;
  align-items: center;

  background: linear-gradient(145deg, #142a45, #102d25);

  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;

  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.6);

  animation: modalAppear 0.25s ease;

  @keyframes modalAppear {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (max-width: 600px) {
    padding: 20px 12px;
    border-radius: 14px;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 18px;

  width: 38px;
  height: 38px;

  border: none;
  border-radius: 50%;

  color: white;
  background: rgba(255, 255, 255, 0.12);

  font-size: 20px;

  cursor: pointer;
  z-index: 5;

  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
`;

const GalleryTitle = styled.h2`
  color: white;
  font-size: clamp(18px, 2vw, 24px);

  margin: 0 45px 20px;
  text-align: center;
`;

const GalleryContent = styled.div`
  position: relative;

  width: 100%;
  height: min(60vh, 600px);

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 15px;
`;

const GalleryMainImage = styled.img`
  width: 100%;
  height: 100%;

  object-fit: contain;

  user-select: none;
`;

const GalleryArrow = styled.button`
  position: absolute;

  top: 50%;
  transform: translateY(-50%);

  width: 46px;
  height: 46px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;

  background: rgba(0, 0, 0, 0.65);
  color: white;

  font-size: 22px;

  cursor: pointer;
  z-index: 2;

  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:first-of-type {
    left: 10px;
  }

  &:last-of-type {
    right: 10px;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-50%) scale(1.08);
  }
`;

const GalleryCounter = styled.p`
  color: #cfd8bc;
  font-size: 14px;
  margin: 15px 0;
`;

const ThumbnailContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  gap: 10px;

  max-width: 100%;
  overflow-x: auto;

  padding: 8px 4px;
`;

const Thumbnail = styled.button`
  flex-shrink: 0;

  width: 65px;
  height: 50px;

  padding: 0;

  border: 2px solid
    ${({ $active }) =>
      $active ? '#a8d5ba' : 'rgba(255,255,255,0.2)'};

  border-radius: 7px;
  overflow: hidden;

  background: transparent;

  cursor: pointer;

  opacity: ${({ $active }) => ($active ? 1 : 0.6)};

  transition:
    opacity 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;

const ThumbnailImage = styled.img`
  width: 100%;
  height: 100%;

  display: block;

  object-fit: cover;
`;
