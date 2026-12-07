import './App.css'
import Bufferline from './assets/Bufferline.tsx'
import Sidebar from './assets/Sidebar.tsx'
import Viewport from './assets/Viewport.tsx'
import Lualine from './assets/Lualine.tsx'
import { projects } from './data/projects'
import { useState } from 'react'

function App() {
  const [openBufferIds, setOpenBufferIds] = useState<string[]>([]);
  const [activeBufferId, setActiveBufferId] = useState<string | null>(null);

  const openBuffer = (id: string) => {
    setOpenBufferIds((prevIds) => prevIds.includes(id) ? prevIds : [...prevIds, id])
    setActiveBufferId(id);
  };

  const closeBuffer = (id: string) => {
    setOpenBufferIds((prevIds) => prevIds.filter((tabId) => tabId !== id))
    if (activeBufferId === id) {
        const remainingIds = openBufferIds.filter((tabId) => tabId !== id);
      if (remainingIds.length > 0) {
      setActiveBufferId(remainingIds[remainingIds.length - 1]);
      } else {
        setActiveBufferId(null);
      }
    }
  }

  return (
    <div id="workspace">
      <div id="mainContent">
        {/* Neo-Tree sidebar */}
        <Sidebar 
          projects = {projects}
          onSelectProject = {openBuffer}
          activeBufferId = {activeBufferId}/>
        <div id="workspaceView">
          {/* Bufferline */}
          <Bufferline 
            openBufferIds={openBufferIds}
            activeBufferId={activeBufferId}
            projects={projects}
            onSelectTab={setActiveBufferId}
            onCloseTab={closeBuffer}
          />
          {/* Workspace Viewport*/}
          <Viewport activeBufferId={activeBufferId} projects={projects}/>
        </div>
      </div>
      
      {/* Lualine */}
      <Lualine activeBufferId={activeBufferId} projects={projects}/>
    </div>
  )
}

export default App
