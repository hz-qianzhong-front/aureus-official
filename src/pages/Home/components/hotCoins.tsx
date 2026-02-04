import { useEffect, useState } from "react";

interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
}

const hotCoinsImgs = {
  "btc": "/images/btc-icon.svg",
  "eth": "/images/eth-icon.svg",
  "xrp": "/images/xrp-icon.svg",
  "usdt": "/images/usdt-icon.svg",
  "bnb": "/images/bnb-icon.svg",
  "sol": "/images/sol-icon.svg",
  "usdc": "/images/usdc-icon.svg",
  "steth": "/images/steth-icon.png",
}

const HotCoins = () => {
    const [coinsData, setCoinsData] = useState<CoinData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCoins = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(
                    "https://usapi.aureusbase.com/info/api/market"
                );
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`);
                }
                const data = await response.json();
                
                // 重新组装数据，替换名称和图片
                const processedData = data.map((coin: CoinData) => {
                    const symbol = coin.symbol.toLowerCase();
                    const customImage = hotCoinsImgs[symbol as keyof typeof hotCoinsImgs];
                    const name = coin.name?.replace('Lido Staked Ether','Lido stETH') || coin.name;
                    return {
                        ...coin,
                        image: customImage || coin.image,
                        name: name
                    };
                });
                
                setCoinsData(processedData);
            } catch (error) {
                console.error("Error fetching coins data:", error);
                setError("Failed to fetch data. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchCoins();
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

    if (loading) {
        return (
            <section className="py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800 opacity-50"></div>
                <div className="container mx-auto relative">
                    <h2 className="text-4xl font-bold mb-4">Hot Cryptocurrency Trends</h2>
                    <p className="text-gray-400 mb-12 text-lg">Track market-leading cryptocurrencies in real-time</p>
                    <div className="flex items-center justify-center min-h-[200px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-400"></div>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800 opacity-50"></div>
                <div className="container mx-auto relative">
                    <h2 className="text-4xl font-bold mb-4">Hot Cryptocurrency Trends</h2>
                    <p className="text-gray-400 mb-12 text-lg">Track market-leading cryptocurrencies in real-time</p>
                    <div className="flex flex-col items-center justify-center min-h-[200px] bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
                        <div className="text-red-400 text-xl mb-4">
                            <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                        <button 
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                        >
                            Reload
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 px-4 relative overflow-hidden bg-black">
        {/* <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800 opacity-50"></div> */}
        <div className="container mx-auto relative">
          <h2 className="text-4xl font-bold mb-4">Hot Cryptocurrency Trends</h2>
          <p className="text-gray-400 mb-12 text-lg">Track market-leading cryptocurrencies in real-time</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coinsData.map((coin, i) => (
              <div
                key={i}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105 border border-orange-200/20"
                style={{background: '#181510'}}
              >
                <div className="flex flex-col justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-black from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <img src={coin.image} alt={coin.name} className="w-full h-full rounded-full" />
                    </div>
                    <div className="ml-3">
                      <div className="font-medium">{coin.symbol.toUpperCase()}</div>
                      <div className="text-sm text-gray-400">{coin.name}</div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="text-xl font-bold text-orange-200">
                      {formatPrice(coin.current_price)}
                    </div>
                    <div className={coin.price_change_percentage_24h > 0 ? "text-green-400" : "text-red-500"}>
                      {formatChange(coin.price_change_percentage_24h)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}

export default HotCoins;