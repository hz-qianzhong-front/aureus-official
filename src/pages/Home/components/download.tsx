import phoneImg from "../../../assets/phone.png";
import shadowImg from "../../../assets/shadow.png"
import { QRCodeSVG } from 'qrcode.react';
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const downloadUrl = "https://download.aureusbase.com/download/Aureus.apk?";
const Download = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
        <section id="download" className="py-20 px-4 relative overflow-hidden bg-black">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-10 relative">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="md:w-1/2 mb-12 md:mb-0"
          >
            <div className="max-w-md flex items-center justify-center relative">
              <img src={phoneImg} alt="phone" width={282} height={576} style={{zIndex: 2}}/>
              <img src={shadowImg} alt="shadow" style={{width: '517px', height: '400px', zIndex: 1, position: 'absolute', top: '50%', left: "50%", transform: 'translate(-50%, -50%) scale(2.3)'}}/>
            </div>
          </motion.div>
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="md:w-1/2 flex flex-col items-center justify-center"
          >
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-4xl text-white font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
            >
              Trade Anytime, Anywhere
            </motion.h2>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              className="w-64 border-gray-700/50">
              {isMobile ? (
                <div className="text-center w-full">
                  <motion.a
                    href={downloadUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex group items-center justify-center w-full"
                  >
                    
                    <div className="relative w-full px-6 py-3 bg-gray-900 ring-1 ring-gray-700/30 rounded-lg leading-none flex items-center justify-center space-x-4">
                      <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <span className="text-gray-100 font-medium">Download APP</span>
                    </div>
                  </motion.a>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-48 h-48 bg-white mx-auto rounded-lg flex items-center justify-center p-2">
                    <QRCodeSVG 
                      value={downloadUrl} 
                      size={160}
                      level="H"
                      imageSettings={{
                        src: "/images/logo2.png",
                        x: undefined,
                        y: undefined,
                        height: 24,
                        width: 24,
                        excavate: true,
                      }}
                    />
                  </div>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-4 text-gray-400"
                  >
                    Scan to Download APP
                  </motion.p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    )
}
export default Download;