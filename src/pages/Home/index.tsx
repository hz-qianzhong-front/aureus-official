import Question from "./components/question";

import Hero from "./components/hero";
import HotCoins from "../Home/components/hotCoins";
import News from "../Home/components/news";
import Download from "./components/download";
import Learn from "./components/learn";

interface HomeProps {
  onImageLoad: () => void;
}

const Home = ({ onImageLoad }: HomeProps) => {
  return (
    <>
      <Hero onImageLoad={onImageLoad} />
      <div id="hot-coins">
        <HotCoins />
      </div>
      <Learn />
      <Download />
      <News />
      <Question />
    </>
  );
};

export default Home;
