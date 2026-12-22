import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';

import { App } from 'src/App';

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
