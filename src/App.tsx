import Header from "./components/Header";
import PageSections from "./components/PageSections";
import ThemeBackground from "./components/ThemeBackgroud";

import { SECTION_IDS } from "./constants/navigation";
import { useAccentTheme } from "./hooks/useAccentTheme";
import { useHoverSounds } from "./hooks/useHoverSounds";
import { usePreloadThemeImages } from "./hooks/usePreloadThemeImages";
import { useSectionSound } from "./hooks/useSectionSound";

const App = () => {
  useHoverSounds();
  useSectionSound(SECTION_IDS);
  usePreloadThemeImages();

  const { accentTheme, setAccentTheme } = useAccentTheme();

  return (
    <div className="h-dvh overflow-hidden">
      <Header />

      <ThemeBackground accentTheme={accentTheme} onThemeChange={setAccentTheme} />

      <PageSections />
    </div>
  );
};

export default App;
