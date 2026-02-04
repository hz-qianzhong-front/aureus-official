import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Footer = () => {
    const [showModal, setShowModal] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleComingSoon = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowModal(true);
        setTimeout(() => setShowModal(false), 2000);
    };
          return (
        <footer className="py-20 px-4 relative" style={{background: '#271501'}}>
          <AnimatePresence>
            {showModal && (
                            <motion.div
                initial={{ 
                  opacity: 0,
                  y: isMobile ? -100 : 0,
                  x: isMobile ? 0 : 100
                }}
                animate={{ 
                  opacity: 1,
                  y: 0,
                  x: 0
                }}
                exit={{ 
                  opacity: 0,
                  y: isMobile ? -100 : 0,
                  x: isMobile ? 0 : 100
                }}
                className="fixed top-8 left-2 right-2 md:left-auto md:right-4 z-50"
              >
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.8 }}
                    className="absolute -inset-[1px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg blur-md"
                  />
                  <div className="relative bg-gray-900/90 backdrop-blur-md px-8 py-3 rounded-lg border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                    <p className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-lg font-bold">
                      Coming Soon
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800 opacity-50"></div>
          <div className="container mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="col-span-1">
              <div className="flex flex-col items-start">
                <img src="/images/logo.png" alt="logo" className="w-20 h-20 mb-6" />
                <p className="text-gray-400 mb-6">The world's leading digital currency exchange, providing you with secure and professional trading services</p>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://t.me/+e1XV7wJWMy9lY2U1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.145.118.181.276.202.466.023.213.035.441.035.683z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://x.com/rfs_global" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="col-span-1">
              <h3 className="text-xl font-bold mb-6 text-orange-200">About Us</h3>
              <ul className="space-y-4">
                {/* <li>
                  <a target="_blank" rel="noopener noreferrer" href={whitePaperUrl} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    WhitePaper
                  </a>
                </li> */}
                <li>
                  <a href="#" onClick={handleComingSoon} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    Join Us
                  </a>
                </li>
                <li>
                  <a href="#" onClick={handleComingSoon} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    Announcements
                  </a>
                </li>
                <li>
                  <a href="#" onClick={handleComingSoon} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-1">
              <h3 className="text-xl font-bold mb-6 text-orange-200">Partner Links</h3>
              <ul className="space-y-4">
                <li>
                  <a href="https://www.feixiaohao.com/" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group" rel="noopener noreferrer">
                  <img src="/images/fxh-04.png" alt="FeiXiaoHao" className="h-6" />
                  </a>
                </li>
                <li>
                  <a href="https://www.8btc.com/" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group" rel="noopener noreferrer">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    8BTC
                  </a>
                </li>
                <li>
                  <a href="https://www.jingdianjie.com/" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group" rel="noopener noreferrer">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    JingDianJie
                  </a>
                </li>
                <li>
                  <a href="https://www.jinse.com/" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group" rel="noopener noreferrer">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-white transition-colors"></span>
                    JinSe Finance
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-orange-200/10 text-center">
            <p className="text-gray-400">© 2025-2026 Aureus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
};

export default Footer;