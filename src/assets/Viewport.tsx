import type { Project } from '../types/project';

interface ViewportProps {
    activeBufferId: string | null;
    projects: Project[];
}

export default function Viewport({activeBufferId, projects} : ViewportProps) {
    
    const activeProject = projects.find((p) => p.id === activeBufferId);

    if (!activeProject) {
        return (
            <div id='viewport'>
                <h1 style={{display: 'flex', justifyContent: 'center', fontSize: 30, fontWeight: 700}}>Welcome!</h1>
                    <p style={{paddingLeft: 20, paddingRight: 20, display: 'flex', justifyContent: 'center'}}>
                        My name is Zach Waggoner. I am 22 years old, and I am a Senior in college pursuing a bachelor's degree in computer science at Pittsburg State University. This is a portfolio website and project in itself. This is where I will display my current projects and skills. I currently do not have a large portfolio, but have a couple of different projects that are complete as well as a couple that are a work in progress.
                    </p>
                    <br></br>
                <h1 style={{display: 'flex', justifyContent: 'center', fontSize: 30, fontWeight: 700}}>Quick Navigation</h1>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Ctrl + E ] or [ Cmd + Shift + E]: Toggle Neo-Tree Sidebar</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Click ] - <span style={{fontWeight: 1000}}>> File in Sidebar</span>: Open Project Buffer Tab</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Click ] - <span style={{fontWeight: 1000}}>> Buffer Tab</span>: Switch active project view.</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ ✕ ] - <span style={{fontWeight: 1000}}>> Close Tab</span>: Close buffer tab.</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Space ] - <span style={{fontWeight: 1000}}>> '/' Keybindings</span>: Open Telescope Modal / Which-Key HUD (Coming Soon!).</p>
            </div>
        )
    } else {
        return (
            <div id='viewport'>
                
            </div>
        )
      }
}