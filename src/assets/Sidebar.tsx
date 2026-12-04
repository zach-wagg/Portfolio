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


    
    return (

        <div id="sidebar" className={isVisible ? 'visible' : ''}>
            <p className='NeoTreeTitle'>Neo-Tree</p>
            {projects.map((project) => (
                
                <div 
                    onClick={() => onSelectProject(project.id)} 
                    key={project.id}
                    className={`file-item ${project.id === activeBufferId ? 'active' : ''}`}
                        ><span>{project.title}</span>
                </div>
            ))}
        </div>
    )
}