echo import React from 'react' > src\main.tsx
echo import ReactDOM from 'react-dom/client' >> src\main.tsx
echo import App from './App' >> src\main.tsx
echo. >> src\main.tsx
echo ReactDOM.createRoot(document.getElementById('root')^!).render( >> src\main.tsx
echo   ^<React.StrictMode^> >> src\main.tsx
echo     ^<App /^> >> src\main.tsx
echo   ^</React.StrictMode^> >> src\main.tsx
echo ^) >> src\main.tsx