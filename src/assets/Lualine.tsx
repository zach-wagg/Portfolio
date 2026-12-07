import { projects } from '../data/projects';
import type { Project } from '../types/project';

interface LualineProps {
    activeBufferId: string | null;
    projects: Project[];
    mode?: string;
}

export default function Lualine({ activeBufferId, projects, mode } : LualineProps) {

    const activeProject = projects.find((p) => p.id === activeBufferId);

    return (
        <div id="lualine">
            {/* Left (Mode and Active File) */}
            <div>
                <span>[-- NORMAL --] </span><span>[git: main] </span><span>[{activeProject?.title || 'No Active Buffer'}]</span>
            </div>
            {/* Middle (Spacer) */}
            <div style={{flex: 1}}></div>
            {/* Right (Editor Info) */}
            <div>
                <span style={{paddingRight: 20}}>[TSX] [UTF-8] [Ln {activeProject?.lines || 0}, Col 1]</span>
            </div>
        </div>
    )
}