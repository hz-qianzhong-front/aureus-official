import { useEffect, useState } from "react";
import BgImg from "../../assets/bg-rfs.png";
const Destroy = () => {

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("https://api.aureusbase.com/pos/order/destroyNumber")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="h-screen w-full pt-16 relative">
      <img src={BgImg} alt="bg" className="h-full w-full object-cover" />

      <div className="absolute h-full w-full top-0 left-0">
        <div className="flex justify-center items-center h-full w-full px-4">
          <div className="backdrop-blur-sm bg-white/50 rounded-xl p-4 md:p-10 text-center text-4xl font-bold text-gray-800 w-full max-w-4xl">
            <h1 className="text-xl md:text-2xl font-bold mb-4">Aureus Destruction Statistics</h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-10 break-all">
              {loading ? "Loading..." : data?.data?.totalNumber.toLocaleString()}
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <div className="bg-white rounded-md p-3 md:p-4 flex flex-col items-center justify-center w-full md:min-w-[200px]">
                <h3 className="text-base md:text-lg font-bold mb-2">
                  Private Placement Destruction
                </h3>
                <h4 className="text-lg md:text-2xl font-bold mb-2 break-all">
                  {loading ? "Loading..." : data?.data?.remainNumber.toLocaleString()} Aureus
                </h4>
              </div>
              <div className="bg-white rounded-md p-3 md:p-4 flex flex-col items-center justify-center w-full md:min-w-[200px]">
                <h3 className="text-base md:text-lg font-bold mb-2">POS Destruction</h3>
                <h4 className="text-lg md:text-2xl font-bold mb-2 break-all">
                  {loading ? "Loading..." : data?.data?.posNumber.toLocaleString()} Aureus
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destroy;
