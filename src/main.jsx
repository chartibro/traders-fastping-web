import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import InstallPage from './InstallPage.jsx'

// 404.html 리다이렉트 처리 (GitHub Pages SPA)
const params = new URLSearchParams(window.location.search);
const redirectPath = params.get('p');
if (redirectPath) {
  window.history.replaceState(null, '', redirectPath);
}

const path = redirectPath || window.location.pathname;
const Component = path === '/install' ? InstallPage : App;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Component />
  </React.StrictMode>,
)
