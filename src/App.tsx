import {Routes,Route, BrowserRouter, Navigate} from 'react-router-dom';
import HomePage from './components/pages/home';
import CareerPage from './components/pages/career';
import BlogPage from './components/pages/blog';
import AboutPage from './components/pages/about';
import HeaderSection from './views/header';
import LoginPage from './components/pages/authentification/login';
import SignUpPage from './components/pages/authentification/sign_up';


export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<HeaderSection/>} >
            <Route index element={<Navigate to="/home" />} />
            <Route path='/home' element={<HomePage />} />
            <Route path="/careers" element={<CareerPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/about-us" element={<AboutPage />} />
          </Route>




          <Route path='/Login' element={<LoginPage/>}/> 
          <Route path='/sign_up' element={<SignUpPage/>}/>
        </Routes>
    </BrowserRouter>
  );
}

        
        