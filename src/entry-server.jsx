import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Kasutatakse ainult ehitamisel: renderdab lehe sisu staatiliseks HTML-iks,
// et otsingumootorid ja AI-otsingud näeksid kogu teksti ilma JavaScriptita.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
