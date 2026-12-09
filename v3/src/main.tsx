import {createRoot,hydrateRoot} from 'react-dom/client';
import {App,type Page} from './App';
import './style.css';
const root=document.getElementById('root');
if(root){const app=<App page={root.dataset.page as Page}/>;if(root.hasChildNodes())hydrateRoot(root,app);else createRoot(root).render(app);}
