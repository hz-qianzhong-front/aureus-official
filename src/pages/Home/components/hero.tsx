import { useEffect, useState } from "react";
import phoneImg from "../../../assets/phone.png";
import bgImg from "../../../assets/home-title-bg.png";
interface CoinData {
    usd: number;
    usd_24h_change: number;
  }
  
  interface PriceData {
    bitcoin: CoinData;
    ethereum: CoinData;
    solana: CoinData;
  }
interface HeroProps {
  onImageLoad: () => void;
}

const Hero = ({ onImageLoad }: HeroProps) => {
    const [priceData, setPriceData] = useState<PriceData | null>(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch(
          "https://usapi.aureusbase.com/info/api/price"
        );
        const data = await response.json();
        setPriceData(data);
      } catch (error) {
        console.error("Error fetching price data:", error);
      }
    };

    fetchPrices();

  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  const formatChange = (change: number) => {
    return change > 0 ? `+${change.toFixed(2)}%` : `${change.toFixed(2)}%`;
  };

  // 预加载图片
  useEffect(() => {
    const img = new Image();
    img.src = phoneImg;
    img.onload = onImageLoad;
  }, [onImageLoad]);
    return (
        <section id="home" className="pt-32 pb-20 px-4 relative overflow-hidden" style={{background:  'linear-gradient(to right, #211203 0%, #1a0e03 20%, #140b03 30%, #0f0803 50%, #0f0703 100%)'}}>
          <div className="absolute inset-0">
            <img src={bgImg} width={'100%'} height={'100%'}/>
          </div>
          <div className="container items-center flex justify-center gap-10 flex-col md:flex-row px-4 md:px-10 relative">
            <div>
              <h1 className="text-4xl/[1.3] md:text-6xl/[1.3] font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 text-center">
                <span className="text-orange-200">World's</span> Leading
                <br />
                Digital Currency Exchange
              </h1>
              <p className="font-[500] mb-8 text-xl/[1.3] md:text-2xl/[1.3] text-gray-400 text-center">
                Secure Asset Protection
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-center gap-6 mt-8">
                <div className="px-12 py-4 bg-gray-800/50 rounded-2xl flex flex-col items-center gap-4 w-full md:w-auto border border-orange-200/20 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
                  <img src="/images/btc-icon.svg" alt="BTC" className="w-10 h-10" />
                  <div className="flex flex-col items-center">
                    <span className="text-white font-medium">BTC/USDT</span>
                    <span className={priceData?.bitcoin?.usd_24h_change ?? 0 > 0 ? "text-red-500" : "text-green-400"}>
                      {priceData?.bitcoin?.usd_24h_change ? formatChange(priceData.bitcoin.usd_24h_change) : "--"}
                    </span>
                    <span className="mt-1 text-white py-1 px-12 rounded-sm" style={{background: 'linear-gradient( 270deg, #CBB18A 0%, #937550 100%)'}}>
                      {priceData ? formatPrice(priceData.bitcoin.usd) : "--"}
                    </span>
                  </div>
                </div>
                <div className="px-12 py-4 bg-gray-800/50 rounded-2xl flex flex-col items-center gap-4 w-full md:w-auto border border-orange-200/20 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
                  <img src="/images/eth-icon.svg" alt="ETH" className="w-10 h-10" />
                  <div className="flex flex-col items-center">
                    <span className="text-white font-medium">ETH/USDT</span>
                    <span className={priceData?.ethereum?.usd_24h_change ?? 0 > 0 ? "text-red-500" : "text-green-400"}>
                      {priceData?.ethereum?.usd_24h_change ? formatChange(priceData.ethereum.usd_24h_change) : "--"}
                    </span>
                    <span className="mt-1 text-white py-1 px-12 rounded-sm" style={{background: 'linear-gradient( 270deg, #CBB18A 0%, #937550 100%)'}}>
                      {priceData ? formatPrice(priceData.ethereum.usd) : "--"}
                    </span>
                  </div>
                </div>
                <div className="px-12 py-4 bg-gray-800/50 rounded-2xl flex flex-col items-center gap-4 w-full md:w-auto border border-orange-200/20 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105" style={{background: 'linear-gradient( 45deg, rgba(85,73,56,0.23) 0%, rgba(25,25,23,0.6) 64%)'}}>
                  <img src="/images/sol-icon.svg" alt="SOL" className="w-11 h-11 bg-black rounded-full p-2" />
                  <div className="flex flex-col items-center">
                    <span className="text-white font-medium">SOL/USDT</span>
                    <span className={priceData?.solana?.usd_24h_change ?? 0 > 0 ? "text-red-500" : "text-green-400"}>
                      {priceData?.solana?.usd_24h_change ? formatChange(priceData.solana.usd_24h_change) : "--"}
                    </span>
                    <span className="mt-1 text-white py-1 px-12 rounded-sm" style={{background: 'linear-gradient( 270deg, #CBB18A 0%, #937550 100%)'}}>
                      {priceData ? formatPrice(priceData.solana.usd) : "--"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    )
}

export default Hero;