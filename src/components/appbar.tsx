import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
export const whitePaperUrl = "https://www.aureusbase.com/white_paper.pdf";
const navItems = [
  { id: "home", text: "Home" },
  { id: "hot-coins", text: "Hot Coins" },
  { id: "learn", text: "Learn" },
  { id: "download", text: "Download" },
  { id: "news", text: "News" },
  { id: "faq", text: "FAQ" },
];

const AppBar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false); // 关闭移动端菜单

    if (!isHomePage) {
      navigate("/", { state: { scrollTo: id } });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      const sections = [
        "home",
        "hot-coins",
        "learn",
        "download",
        "news",
        "faq",
      ];

      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (
            rect.top <= window.innerHeight / 3 &&
            rect.bottom >= window.innerHeight / 3
          ) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // 处理从其他页面导航到首页后的滚动
  useEffect(() => {
    if (isHomePage && location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setActiveSection(targetId);
        }
      }, 100);
      // 清除state，避免重复滚动
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [isHomePage, location.state, navigate]);

  // 防止菜单打开时背景滚动
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-50 border-b border-orange-200/10"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <motion.div whileHover={{ scale: 1.1 }} className="text-2xl font-bold">
          <Link to="/">
            <img src="/images/logo.png" alt="logo" className="h-12 w-12" />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          className="hidden md:flex items-center space-x-8"
        >
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.5,
                    delay: index * 0.1,
                  },
                },
              }}
              onClick={() => scrollToSection(item.id)}
              className={`text-white hover:text-blue-500 
              bg-transparent border-none cursor-pointer m-0 p-0
              transition-colors duration-300
              ${
                isHomePage && activeSection === item.id ? "text-blue-500" : ""
              }`}
            >
              {item.text}
            </motion.button>
          ))}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.5,
                  delay: navItems.length * 0.1,
                },
              },
            }}
            className={`m-0 p-0
            transition-colors duration-300`}
          >
            <Link
              to="/destroy"
              className={`text-white hover:text-blue-500 
              bg-transparent border-none cursor-pointer m-0 p-0
              transition-colors duration-300
              ${location.pathname === "/destroy" ? "text-blue-500" : ""}`}
            >
              AVR Destroy
            </Link>
          </motion.div>
          {/* <motion.a
            href={whitePaperUrl}
            target="_blank"
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.5,
                  delay: navItems.length * 0.1
                }
              }
            }}
            className="text-white hover:text-blue-500 
            bg-transparent border-none cursor-pointer m-0 p-0
            transition-colors duration-300"
          >
            WhitePaper
          </motion.a> */}
        </motion.div>

        {/* 移动端菜单图标 */}
        <motion.button
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden text-white hover:text-blue-500 
          bg-transparent border-none cursor-pointer m-0 p-2
          transition-colors duration-300"
          aria-label="打开菜单"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>
      </div>

      {/* 移动端侧边栏菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />

            {/* 侧边栏 */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-80 bg-black/95 backdrop-blur-md z-50 md:hidden
                       border-l border-orange-200/10 shadow-2xl"
            >
              {/* 关闭按钮 */}
              <div className="flex items-center justify-between p-4 border-b border-orange-200/10">
                <div className="text-xl font-bold text-white">Aureus</div>
                <motion.button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white hover:text-blue-500 
                  bg-transparent border-none cursor-pointer m-0 p-2
                  transition-colors duration-300"
                  aria-label="关闭菜单"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* 导航项 */}
              <div className="flex flex-col h-[calc(100vh-4rem)] overflow-y-auto py-4">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-6 py-4 text-white hover:text-blue-500 
                    hover:bg-white/5 bg-transparent border-none cursor-pointer m-0
                    transition-all duration-300 border-l-4 border-transparent
                    ${
                      isHomePage && activeSection === item.id
                        ? "text-blue-500 border-blue-500 bg-white/5"
                        : ""
                    }`}
                  >
                    {item.text}
                  </motion.button>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                  className="px-6 py-4"
                >
                  <Link
                    to="/destroy"
                    onClick={() => setIsMenuOpen(false)}
                    className={`block text-white hover:text-blue-500 
                    hover:bg-white/5 py-4 px-0 transition-all duration-300
                    border-l-4 border-transparent
                    ${
                      location.pathname === "/destroy"
                        ? "text-blue-500 border-blue-500 bg-white/5"
                        : ""
                    }`}
                  >
                    AVR Destroy
                  </Link>
                </motion.div>

                {/* <motion.a
                  href={whitePaperUrl}
                  target="_blank"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navItems.length + 1) * 0.1, duration: 0.3 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-left px-6 py-4 text-white hover:text-blue-500 
                  hover:bg-white/5 transition-all duration-300 border-l-4 border-transparent"
                >
                  WhitePaper
                </motion.a> */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default AppBar;
