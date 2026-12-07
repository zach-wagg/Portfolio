import { useState, useEffect } from 'react';
import type { Project } from '../types/project';

interface SidebarProps {
    projects: Project[];
    onSelectProject: (id: string) => void;
    activeBufferId?: string | null;
}

// Sidebar
export default function Sidebar({ projects, onSelectProject, activeBufferId} : SidebarProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [isProjectsOpen, setIsProjectsOpen] = useState(false);

    // Global keyboard listener
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Check for Ctrl + E (or Cmd + Shift + E on Mac)
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'e') { // NOTE: Eventually will be changed to <space> to allow for "Which Key" sequences
                event.preventDefault(); // Prevents default browser actions (Opens URL Bar)
                setIsVisible((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    if (!isVisible) return null;

    const projectsChevron = isProjectsOpen ? ( // Change colors of SVGs
        <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" fill="var(--color-vim-fg)" viewBox="0 0 640 640"><path d="M297.4 470.6C309.9 483.1 330.2 483.1 342.7 470.6L534.7 278.6C547.2 266.1 547.2 245.8 534.7 233.3C522.2 220.8 501.9 220.8 489.4 233.3L320 402.7L150.6 233.4C138.1 220.9 117.8 220.9 105.3 233.4C92.8 245.9 92.8 266.2 105.3 278.7L297.3 470.7z"/></svg>
    ) : (
        <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" fill="var(--color-vim-fg)" viewBox="0 0 640 640"><path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z"/></svg>
    );

    return (

        <div id="sidebar" className={isVisible ? 'visible' : ''}>
            <p className='NeoTreeTitle'>Neo-Tree</p>
            <span 
                className="projectsFileTree"
                onClick={() => setIsProjectsOpen((prev) => !prev)}
                >{projectsChevron} projects/
            </span>
            {isProjectsOpen && (
                <div className="file-tree-nested">
                    {projects.map((project) => (
                        <div 
                            onClick={() => onSelectProject(project.id)} 
                            key={project.id}
                            className={`file-item ${project.id === activeBufferId ? 'active' : ''}`}
                                ><span>{project.title}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}