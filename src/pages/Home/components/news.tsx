import { useEffect } from "react";
import "../../../assets/news.css";

const News = () => {
  const news = [
    {
      title:
        "Latest Developments and Market Analysis in Global Cryptocurrency Trading",
      description:
        "In-depth analysis of current market trends, providing professional market insights for investors",
      link: "https://www.theblock.co/post/359545/nyse-proposed-rule-change-list-trumps-truth-social-bitcoin-ether-etf",
      image:
        "https://www.tbstat.com/cdn-cgi/image/format=webp,q=50,w=1200/wp/uploads/2024/07/20240715_Trump_News_2-1200x675.jpg",
    },
    {
      title:
        "Grayscale Rolls Out Investment Trust Focused on Space and Times SXT Token",
      description:
        "Grayscale Investments has launched a new investment trust focused on space and times SXT token",
      link: "https://www.theblock.co/post/359539/grayscale-rolls-out-investment-trust-focused-on-space-and-times-sxt-token",
      image:
        "https://www.tbstat.com/cdn-cgi/image/format=webp,q=50,w=1200/wp/uploads/2025/04/20250411_Tokens_News_2-1200x675.jpg",
    },
    {
      title:
        "SharpLink Gaming Expands Crypto Treasury to 188,478 ETH in Second Ether Acquisition",
      description:
        "SharpLink Gaming has expanded its crypto treasury to 188,478 ETH in its second ether acquisition",
      link: "https://www.theblock.co/post/359496/sharplink-gaming-expands-crypto-treasury-to-188478-eth-in-second-ether-acquisition",
      image:
        "https://www.tbstat.com/cdn-cgi/image/format=webp,q=50,w=1200/wp/uploads/2024/07/20240724_Ethereum_News_3-1200x675.jpg",
    },
  ];

  useEffect(() => {
    const cards = document.querySelectorAll(".news-card");

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent;
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x = mouseEvent.clientX - rect.left - rect.width / 2;
      const y = mouseEvent.clientY - rect.top - rect.height / 2;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    };

    cards?.forEach((card) => {
      card.addEventListener("mousemove", handleMouseMove);
    });
    return () => {
      cards?.forEach((card) => {
        card.removeEventListener("mousemove", handleMouseMove);
      });
    };
  }, []);

  return (
    <section
      id="news"
      className="py-20 px-4 bg-gray-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-50" style={{background: '#271501'}}></div>
      <div className="container mx-auto relative">
        <h2 className="text-4xl font-bold mb-4">Latest News</h2>
        <p className="text-gray-400 mb-12 text-lg">
          Stay updated with market trends and industry insights
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {news.map((item, i) => (
            <div
              key={i}
              className="news-card bg-gray-800/50 backdrop-blur-sm rounded-xl border border-orange-200/10 overflow-hidden relative"
              style={{background: '#281E11'}}
            >
              <div className="h-48 overflow-hidden z-50 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4">
                  <a
                    target="_blank"
                    href={item.link}
                    className="text-white hover:bg-clip-text hover:text-transparent hover:bg-gradient-to-r from-orange-500 to-orange-300 transition-all duration-300"
                  >
                    {item.title}
                  </a>
                </h3>
                <p className="text-gray-400 mb-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
