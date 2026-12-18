import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// 이전 주소(/#/about, /#/projects) 호환
if (window.location.hash.startsWith('#/')) {
  const { origin, hash } = window.location;
  window.location.replace(`${origin}/${hash.replace(/^#\/+/, '')}`);
} else {
  const root = document.getElementById('root');
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
  // 빌드 결과물은 미리 렌더링된 HTML이 있으므로 hydrate, 개발 서버는 새로 렌더링
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
