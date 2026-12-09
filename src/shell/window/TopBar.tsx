// Cycle 3 (the WindowView split): the top bar and the four things it does, moved out of
// shell/WindowView.tsx as they were. VIEW-005 / VIEW-011 keep the screen and the page; SET-020 and
// VIEW-011 shows the app name only when Settings says so.
import TopBar from "../../chrome/TopBar";
import { chromeShown } from "../../chrome/chromeItems";
import { stepAllowed, travel } from "../../projects/nav";
import { zoomFactor } from "../../settings/zoom";
import { useWindow } from "./store";

export default function WindowTopBar() {
  const {
    settings, screen, setScreen, classic, leftWidth, setPalette,
    installedIds, codex, sidebarOpen, setSidebarOpen, step,
    hist, stillThere, settingsOpen, setNotice,
  } = useWindow();
  return (
    <TopBar
      appName={chromeShown(settings, "titleBarAppName")}
      screen={screen}
      classic={classic}
      sidebarWidth={leftWidth}
      appMenu
      onNotice={setNotice}
      uiZoom={zoomFactor()}
      onScreen={setScreen}
      installed={installedIds} codexAccount={codex.accounts.length > 0} onSearch={() => setPalette(true)} onBack={!stepAllowed(screen === "terminals", settingsOpen) || travel(hist, -1, stillThere) === null ? undefined : () => step(-1)} onForward={!stepAllowed(screen === "terminals", settingsOpen) || travel(hist, 1, stillThere) === null ? undefined : () => step(1)} sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((o) => !o)} />
  );
}
