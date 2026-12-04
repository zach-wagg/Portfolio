import type { Project } from '../types/project';

interface BufferlineProps {
    openBufferIds: string[];
    activeBufferId: string | null;
    projects: Project[];
    onSelectTab: (id: string) => void;
    onCloseTab: (id: string) => void;
}

export default function Bufferline({
    openBufferIds,
    activeBufferId,
    projects,
    onSelectTab,
    onCloseTab,
}: BufferlineProps) {
    return (
        <div id="bufferLine">
            {openBufferIds.map((id) => {
                const project = projects.find((p) => p.id === id);
                if (!project) return null;
                
                return (
                <div
                    onClick={() => onSelectTab(id)}
                    key={id}
                    className={`tab ${project.id === activeBufferId ? 'active' : ''}`}
                    ><span>{project.title}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onCloseTab(id);
                        }}
                        className='closeButton'
                        > ✕ 
                    </button>
                </div>
                );
            })}
        </div>
    );
}