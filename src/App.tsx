import { useState } from 'react';
import CourseList from './components/CourseList';
import CourseDetail from './components/CourseDetail';
import { Course } from './types';
import Window from './components/xp/Window';
import Taskbar from './components/xp/Taskbar';
import DesktopIcon from './components/xp/DesktopIcon';
import StartMenu from './components/xp/StartMenu';
import { Monitor, Trash2, Globe } from 'lucide-react';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [windows, setWindows] = useState([
    { id: 'tracker', title: 'UMD Course Tracker - Internet Explorer', minimized: false, zIndex: 1 }
  ]);

  const toggleStart = () => setIsStartOpen(!isStartOpen);

  const minimizeWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, minimized: true } : w));
  };

  const restoreWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, minimized: false, zIndex: Math.max(...windows.map(win => win.zIndex)) + 1 } : w));
  };

  const closeWindow = (id: string) => {
    // For now, just minimize instead of closing the main app
    minimizeWindow(id);
  };

  const focusWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, zIndex: Math.max(...windows.map(win => win.zIndex)) + 1 } : w));
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center font-['Tahoma']"
      style={{ backgroundImage: "url('/bliss.png')" }}
      onClick={() => isStartOpen && setIsStartOpen(false)}
    >
      {/* Desktop Icons */}
      <div className="absolute inset-0 z-0 p-4 flex flex-col gap-4 flex-wrap content-start h-[calc(100vh-30px)]">
        <DesktopIcon
          label="My Computer"
          icon={Monitor}
          onClick={() => { }}
        />
        <DesktopIcon
          label="Recycle Bin"
          icon={Trash2}
          onClick={() => { }}
        />
        <DesktopIcon
          label="Internet Explorer"
          icon={Globe}
          onClick={() => restoreWindow('tracker')}
        />
        <DesktopIcon
          label="Course Tracker"
          icon={Globe} // Could use a custom icon
          onClick={() => restoreWindow('tracker')}
        />
      </div>

      {/* Windows */}
      <div className="relative z-10 h-[calc(100vh-30px)] w-full pointer-events-none">
        {windows.map(win => (
          !win.minimized && win.id === 'tracker' && (
            <div key={win.id} className="pointer-events-auto absolute inset-0 flex items-center justify-center">
              <Window
                title={win.title}
                className="h-[80vh] w-[90vw] max-w-5xl"
                onClose={() => closeWindow(win.id)}
                onMinimize={() => minimizeWindow(win.id)}
                isActive={true} // Simplified for single window
                onFocus={() => focusWindow(win.id)}
              >
                <div className="h-full w-full overflow-hidden flex flex-col">
                  {/* IE Toolbar Mockup */}
                  <div className="bg-[#ECE9D8] border-b border-[#D1CEBF] p-1 flex items-center gap-2 shadow-[inset_0_-1px_0_white]">
                    <div className="flex items-center gap-1">
                      <button className="h-[22px] w-[22px] rounded-full bg-green-500/20 border border-green-600/30 flex items-center justify-center">
                        <span className="text-green-700 text-xs">←</span>
                      </button>
                      <button className="h-[22px] w-[22px] rounded-full bg-gray-500/20 border border-gray-600/30 flex items-center justify-center">
                        <span className="text-gray-700 text-xs">→</span>
                      </button>
                    </div>
                    <div className="flex-1 bg-white border border-[#7F9DB9] h-[22px] flex items-center px-2 text-xs font-['Tahoma'] text-gray-600">
                      http://tracker.umd.edu/courses
                    </div>
                  </div>

                  <main className="flex-1 overflow-auto p-4 bg-white">
                    {selectedCourse ? (
                      <CourseDetail
                        course={selectedCourse}
                        onBack={() => setSelectedCourse(null)}
                      />
                    ) : (
                      <CourseList onCourseSelect={setSelectedCourse} />
                    )}
                  </main>
                </div>
              </Window>
            </div>
          )
        ))}
      </div>

      {/* Start Menu */}
      {isStartOpen && (
        <div onClick={(e) => e.stopPropagation()}>
          <StartMenu onClose={() => setIsStartOpen(false)} />
        </div>
      )}

      <Taskbar
        onStartClick={toggleStart}
        isStartOpen={isStartOpen}
        windows={windows}
        onWindowClick={(id) => windows.find(w => w.id === id)?.minimized ? restoreWindow(id) : minimizeWindow(id)}
      />
    </div>
  );
}

export default App;
