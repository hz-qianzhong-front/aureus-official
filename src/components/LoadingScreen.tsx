const LoadingScreen = () => {
    return (
      <div className="fixed inset-0 bg-gray-900 flex items-center justify-center z-50">
        <div className="relative">
          {/* 背景渐变 */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl"></div>
          
          {/* Logo和加载动画 */}
          <div className="relative flex flex-col items-center">
            <img src="/images/logo.png" alt="logo" className="w-24 h-24 mb-8 animate-pulse" />
            
            {/* 加载动画 */}
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-3 h-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 rounded-full bg-pink-500 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
            
            {/* 加载文本 */}
            <p className="mt-4 text-gray-400 text-lg">Loading...</p>
          </div>
        </div>
      </div>
    );
  };
  
  export default LoadingScreen;