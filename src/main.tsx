import '@fontsource-variable/inter/wght.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/projects.css';
import './styles/showcase.css';
import './styles/about.css';
import './styles/experience.css';
import './styles/gallery.css';
import './styles/contact.css';
import './styles/creator.css';
import './styles/welcome.css';
import './styles/overlays.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// Built pages arrive pre-rendered; the dev server and 404.html start empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
