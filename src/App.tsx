import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destroy from './pages/Destroy';
import LoadingScreen from './components/LoadingScreen';




const ScrollToTop = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [location.pathname]);
  
  return null;
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  useEffect(() => {
  
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isImageLoaded]);

  const handleImageLoaded = () => {
    setIsImageLoaded(true);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home onImageLoad={handleImageLoaded} />} />
          <Route path="/destroy" element={<Destroy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;