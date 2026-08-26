import React from 'react';
import ReactDOM from 'react-dom/client';
import { AlphabetGameContainer } from './presentation/components/AlphabethGameContainer';
// import './index.css'

import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AlphabetGameContainer />
  </React.StrictMode>
);