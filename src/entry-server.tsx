import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Used by scripts/postbuild.mts to write each route as real HTML. */
export const render = (path: string) => renderToString(<StrictMode><App initialPath={path} /></StrictMode>);
