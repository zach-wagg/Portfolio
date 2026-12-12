import type { Project } from '../types/project';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import { useEffect, useState } from 'react';

interface ViewportProps {
    activeBufferId: string | null;
    projects: Project[];
}

export default function Viewport({activeBufferId, projects} : ViewportProps) {
    const activeProject = projects.find((p) => p.id === activeBufferId);
    const [markdownContent, setMarkdownContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [isZenMode, setIsZenMode] = useState(false); // Seems to be backwards, will need to check my Left and Right panes to see why they are backwards.
    const [showNoDemoDialog, setShowNoDemoDialog] = useState(true);

    const hasDemo = Boolean(activeProject?.demoURL);

    // Reset dialog state back to true when switching active project tabs
    useEffect(() => {
    setShowNoDemoDialog(true);
  }, [activeProject?.id]);

    useEffect(() => {
        setIsLoading(true);
    }, [activeProject?.id]);

    useEffect(() => {
        const path = activeProject?.markdownPath;

        if (!path) return;

        const loadMarkdown = async () => {
            const res = await fetch(path);
            const text = await res.text();
            setMarkdownContent(text);
        };

        loadMarkdown();
    }, [activeProject?.markdownPath]);
 
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Check for Ctrl + Z (or Cmd + Shift + Z)
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') { //NOTE: Eventually will be changed to <space> to allow for "Which Key" sequences
                event.preventDefault(); // Prevents default browser actions
                setIsZenMode((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);
    
    if (!activeProject) {
        return (
            <div id='viewport'>
                <h1 >Welcome to my Portfolio!</h1>
                    <p style={{paddingLeft: 20, paddingRight: 20, display: 'flex', justifyContent: 'center'}}>
                        My name is Zach Waggoner. I am 22 years old, and I am a Senior in college pursuing a bachelor's degree in computer science at Pittsburg State University. This website is a project in itself designed to highlight my evolving skillset. It is inspired by the Neo-Vim IDE, LazyVim. While my collection is growing, this space features a mix of finished builds and ongoing projects that are still work-in-progress. Below you will find instruciton on how to navigate my site.
                    </p>
                    <br></br>
                <h1 >Quick Navigation</h1>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Ctrl + E ] or [ Cmd + Shift + E]: Toggle Neo-Tree Sidebar</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Click ] <span style={{fontWeight: 1000}}>{'->'} File in Sidebar</span>: Open Project Buffer Tab</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Click ] <span style={{fontWeight: 1000}}>{'->'} Buffer Tab</span>: Switch active project view.</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ ✕ ] <span style={{fontWeight: 1000}}>{'->'} Close Tab</span>: Close buffer tab.</p>
                    <p style={{paddingLeft: 20, display: 'flex', justifyContent: 'center'}}>[ Space ] <span style={{fontWeight: 1000}}>{'->'} '/' Keybindings</span>: Open Telescope Modal / Which-Key HUD (Coming Soon!).</p>
            </div>
        )
    } else {

        return (
            <div id='viewport'>
              {!hasDemo && showNoDemoDialog && (
                <div className="noDemoDialog">
                  <div className="noDemoDialogHeader">
                    <span className="noDemoDialogTitle">
                      No Live Preview
                    </span>
                    <button
                      onClick={() => setShowNoDemoDialog(false)}
                      className="noDemoDialogCloseBtn"
                      title="Close dialog"
                    >
                      [ ✕ ]
                    </button>
                  </div>
                  <p className="noDemoDialogText">
                    This project does not have an active live preview URL linked. Documentation has expanded to full-width reading view.
                  </p>
                  <div className="noDemoDialogFooter">
                    <button
                      onClick={() => setShowNoDemoDialog(false)}
                      className="noDemoDialogDismissBtn"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}
                <div id='splitContainer'>
                    <div className='leftPane prose prose-invert max-w-none p-4' style={{display: isZenMode ? 'none' : 'block'}}>
                        <h1>{activeProject.title}</h1>
                        <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>{markdownContent}</Markdown>
                    </div>
                    {/* Still need to add styling for isZenMode in rightPane */}
                    <div className='rightPane' style={{display: hasDemo ? 'block' : 'none'}}>
                        {activeProject.demoURL ? (
                            <>
                                {/* Loading Overlay */}
                                {isLoading && (
                                    <div className='loadingOverlay'>
                                        <p>Loading Project Preview...</p>
                                    </div>
                                )}
                                <iframe 
                                    src={activeProject.demoURL} 
                                    title={activeProject.title} 
                                    sandbox='allow-scripts allow-same-origin'
                                    onLoad={() => {
                                        console.log('Iframe finished loading!');
                                        setIsLoading(false);
                                    }}
                                ></iframe>
                            </>
                        ) : (
                            <div>
                                <h1>No Live Preview Available</h1>
                                <p>This project does not currently have an active live demo URL linked.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )
      }
}
