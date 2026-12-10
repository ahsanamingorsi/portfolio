import { lazy, Suspense, useCallback, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollChrome } from './components/layout/ScrollChrome';
import { Welcome } from './components/welcome/Welcome';
import { getProject } from './data/projects';
import { useHotkey } from './hooks/useHotkey';
import { useTheme } from './hooks/useTheme';
import { matchPath, Router, useRouter } from './lib/router';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectPage from './pages/ProjectPage';

// Split out of the first load: only fetched when the search is opened.
const CommandPalette = lazy(() => import('./components/navigation/CommandPalette'));

function Shell() {
  const { path } = useRouter();
  const { pref, cycle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);

  const openPalette = useCallback(() => { setPaletteLoaded(true); setPaletteOpen(true); }, []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useHotkey('mod+k', useCallback((e: KeyboardEvent) => { e.preventDefault(); setPaletteLoaded(true); setPaletteOpen((o) => !o); }, []));
  useHotkey('/', useCallback((e: KeyboardEvent) => { e.preventDefault(); openPalette(); }, [openPalette]));
  useHotkey('t', cycle);

  const projectMatch = matchPath('/projects/:slug', path);
  const project = projectMatch ? getProject(projectMatch.slug) : undefined;

  let page;
  if (path === '/') page = <HomePage />;
  else if (project) page = <ProjectPage key={project.slug} project={project} />;
  else page = <NotFoundPage onOpenPalette={openPalette} />;

  return (
    <>
      <Welcome />
      <ScrollChrome />
      <Header themePref={pref} onCycleTheme={cycle} onOpenPalette={openPalette} />
      <main id="main" key={path} className="page" tabIndex={-1}>{page}</main>
      <Footer />
      {paletteLoaded && (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onClose={closePalette} onToggleTheme={cycle} />
        </Suspense>
      )}
    </>
  );
}

/** `initialPath` is only used when pages are pre-rendered at build time. */
export default function App({ initialPath }: { initialPath?: string }) {
  return <Router initialPath={initialPath}><Shell /></Router>;
}
