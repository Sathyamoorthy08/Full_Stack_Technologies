import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import Home from './pages/Home';
import ExperimentOne from './pages/ExperimentOne';
import './styles/global.css';
import './styles/home.css';
import './styles/experiment.css';
function App() { return <BrowserRouter><div className="app-frame"><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/experiment/1" element={<ExperimentOne/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></div></BrowserRouter>; }
export default App;
