
import React, { useEffect, useState } from "react";

import agro1 from "../assets/images/agro/1.png";

import ins1 from "../assets/images/insurance/1.webp";
import ins2 from "../assets/images/insurance/2.webp";
import ins3 from "../assets/images/insurance/3.webp";
import ins4 from "../assets/images/insurance/4.webp";

import "../assets/styles/Project.scss";

interface ProjectData {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    images: string[];
}

const projects: ProjectData[] = [
    {
        id: 1,
        title: "Agro Connect",
        description:
            "Developed a web application to connect farmers with customers, helping improve access to agricultural products and simplify product discovery.",
        technologies: [
            "React.js",
            "Node.js",
            "MySQL",
            "JavaScript",
            "HTML5",
            "CSS3",
            "REST API",
            "Git",
            "GitHub"
        ],
        images: [agro1],
    },
    {
        id: 2,
        title: "Insurance Management System",
        description:
            "Developed a responsive insurance management application with a user-friendly interface and efficient backend functionality.",
        technologies: [
            "React.js",
            "Node.js",
            "PostgreSQL",
            "JavaScript",
            "TypeScript",
            "HTML5",
            "CSS3",
            "REST API",
            "Git",
            "GitHub"
        ],
        images: [ins1, ins2, ins3, ins4],
    },
];

function Project(): React.JSX.Element {
    const [selectedProject, setSelectedProject] =
        useState<ProjectData | null>(null);

    const [currentImage, setCurrentImage] = useState<number>(0);
    const [touchStart, setTouchStart] = useState<number | null>(null);

    const closeGallery = (): void => {
        setSelectedProject(null);
        setCurrentImage(0);
    };

    const openGallery = (project: ProjectData): void => {
        setSelectedProject(project);
        setCurrentImage(0);
    };

    const nextImage = (): void => {
        if (!selectedProject) return;

        setCurrentImage((prev) =>
            (prev + 1) % selectedProject.images.length
        );
    };

    const previousImage = (): void => {
        if (!selectedProject) return;

        setCurrentImage((prev) =>
            (prev - 1 + selectedProject.images.length) %
            selectedProject.images.length
        );
    };

    // Keyboard navigation
    useEffect(() => {
        if (!selectedProject) return;

        const handleKeyDown = (e: KeyboardEvent): void => {
            if (e.key === "Escape") closeGallery();
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") previousImage();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [selectedProject, currentImage]);

    // Mobile swipe
    const handleTouchStart = (
        e: React.TouchEvent<HTMLDivElement>
    ): void => {
        setTouchStart(e.touches[0].clientX);
    };

    const handleTouchEnd = (
        e: React.TouchEvent<HTMLDivElement>
    ): void => {
        if (touchStart === null) return;

        const difference =
            touchStart - e.changedTouches[0].clientX;

        if (difference > 50) nextImage();
        if (difference < -50) previousImage();

        setTouchStart(null);
    };

    return (
        <div className="projects-container" id="projects">
            <h1>Personal Projects</h1>

            {/* PROJECT GRID */}
            <div className="projects-grid">
                {projects.map((project) => (
                    <div
                        className="project"
                        key={project.id}
                        onClick={() => openGallery(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (
                                e.key === "Enter" ||
                                e.key === " "
                            ) {
                                e.preventDefault();
                                openGallery(project);
                            }
                        }}
                        aria-label={`View ${project.title} images`}
                    >
                        <div className="project-image">
                            <img
                                src={project.images[0]}
                                className="zoom"
                                alt={`${project.title} preview`}
                            />

<<<<<<< HEAD
                            <span className="image-count">
                                {project.images.length} Images
                            </span>
                        </div>

                        <div className="project-content">
                            <h2>{project.title}</h2>

                            <p>{project.description}</p>

                            <div className="project-technologies">
                                {project.technologies.map(
                                    (tech, index) => (
                                        <span key={index}>
                                            {tech}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* IMAGE GALLERY MODAL */}
            {selectedProject && (
                <div
                    className="project-gallery-overlay"
                    onClick={closeGallery}
                >
                    <div
                        className="project-gallery-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* HEADER */}
                        <div className="gallery-header">
                            <div>
                                <h2>{selectedProject.title}</h2>

                                <p>
                                    Image {currentImage + 1} of{" "}
                                    {selectedProject.images.length}
                                </p>
                            </div>

                            <button
                                className="gallery-close"
                                onClick={closeGallery}
                                aria-label="Close gallery"
                                type="button"
                            >
                                &times;
                            </button>
                        </div>

                        {/* IMAGE */}
                        <div
                            className="gallery-image-container"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
=======
                    <div className="project-content">
                        <h2>Agro Connect</h2>

                        <p>
                            Developed a full-stack web application connecting farmers
                            and consumers, featuring product management, responsive
                            interfaces, and secure REST API integration. Implemented
                            CRUD operations, input validation, and optimized database
                            queries to improve application reliability and data integrity.
                        </p>

                        <div className="project-technologies">
                            <span>React.js</span>
                            <span>TypeScript</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MySQL</span>
                            <span>REST APIs</span>
                            <span>GitHub Actions CI/CD</span>
                        </div>

                        <a
                            href="3"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-button"
>>>>>>> 59219e66383f66553d62455fea5f7017edfc2d51
                        >
                            <img
                                src={selectedProject.images[currentImage]}
                                alt={`${selectedProject.title} screenshot ${currentImage + 1}`}
                            />

                            {selectedProject.images.length > 1 && (
                                <>
                                    <button
                                        className="gallery-nav gallery-prev"
                                        onClick={previousImage}
                                        aria-label="Previous image"
                                        type="button"
                                    >
                                        &#10094;
                                    </button>

                                    <button
                                        className="gallery-nav gallery-next"
                                        onClick={nextImage}
                                        aria-label="Next image"
                                        type="button"
                                    >
                                        &#10095;
                                    </button>
                                </>
                            )}
                        </div>

                        {/* FOOTER */}
                        <div className="gallery-footer">
                            <div className="gallery-dots">
                                {selectedProject.images.map(
                                    (_, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className={
                                                currentImage === index
                                                    ? "active"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setCurrentImage(index)
                                            }
                                            aria-label={`View image ${index + 1}`}
                                        />
                                    )
                                )}
                            </div>

                            <span>
                                {currentImage + 1} /{" "}
                                {selectedProject.images.length}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Project;
