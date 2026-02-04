const Learn = () => {
    return (
        <section id="learn" className="py-20 px-4 relative overflow-hidden" >
        <div className="absolute inset-0 opacity-50" style={{background: '#271501'}}></div>
        <div className="container mx-auto relative">
          <h2 className="text-4xl font-bold mb-4">Beginner's Guide</h2>
          <p className="text-gray-400 mb-12 text-lg">
            Three simple steps to start your cryptocurrency journey
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center border border-orange-200/20 rounded-xl p-8 bg-gray-800/30 backdrop-blur-sm hover:bg-gray-700/30 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
              <div className="h-[100px] w-[100px] mb-6 transform transition-transform hover:rotate-6">
                <img src="/images/newone2x.png" alt="" className="w-full h-full" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-orange-200">
                Create Account
              </h3>
              <p className="text-gray-400 text-center">
                Comprehensive account and fund security with multi-factor
                authentication
              </p>
            </div>
            <div className="flex flex-col items-center border border-orange-200/20 rounded-xl p-8 bg-gray-800/30 backdrop-blur-sm hover:bg-gray-700/30 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
              <div className="h-[100px] w-[100px] mb-6 transform transition-transform hover:rotate-6">
                <img src="/images/newtwo2x.png" alt="" className="w-full h-full" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-orange-200">
                Deposit Funds
              </h3>
              <p className="text-gray-400 text-center">
                Multiple deposit methods, 24/7 deposit service with fast
                processing
              </p>
            </div>
            <div className="flex flex-col items-center border border-orange-200/20 rounded-xl p-8 bg-gray-800/30 backdrop-blur-sm hover:bg-gray-700/30 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
              <div className="h-[100px] w-[100px] mb-6 transform transition-transform hover:rotate-6">
                <img src="/images/newthree2x.png" alt="" className="w-full h-full" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-orange-200">
                Start Trading
              </h3>
              <p className="text-gray-400 text-center">
                Real-time global market updates, multiple trading pairs,
                professional and secure trading experience
              </p>
            </div>
          </div>
        </div>
      </section>
    )
}
export default Learn;