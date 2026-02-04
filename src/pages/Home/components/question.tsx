import { useState } from 'react';

const questions = [
  {
    id: 1,
    question: "How does a cryptocurrency exchange like Aureus work?",
    answer: "Aureus is a professional cryptocurrency trading platform that connects buyers and sellers through a matching trading system. We provide a secure trading environment, real-time market data, and diverse trading pairs to help users trade digital assets conveniently."
  },
  {
    id: 2,
    question: "What products does Aureus offer?",
    answer: "We offer a diverse range of trading products, including: spot trading, futures trading, margin trading, and fiat trading. We also provide professional market analysis tools and asset management features to meet the investment needs of different users."
  },
  {
    id: 3,
    question: "How to buy cryptocurrency on Aureus?",
    answer: "Buying cryptocurrency on Aureus is very simple: 1. Register and complete identity verification; 2. Deposit funds to your account; 3. Select the cryptocurrency trading pair you want to buy; 4. Set the purchase price and quantity; 5. Confirm the trade. The whole process is convenient and easy for beginners."
  },
  {
    id: 4,
    question: "Is Aureus a secure cryptocurrency exchange?",
    answer: "Yes, security is our top priority. We employ multiple security protection mechanisms, including: cold and hot wallet separation storage, multi-signature technology, real-time monitoring systems, and regular security audits. We also provide users with multiple security guarantees such as multi-factor authentication and fund passwords."
  }
];

const Question = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleQuestion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 px-4 bg-black">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-12">Frequently Asked Questions</h2>

        <div className="grid grid-cols-1 gap-4 mx-auto">
          {questions.map((item) => (
            <div 
              key={item.id}
              className="rounded-lg overflow-hidden transition-all duration-300 ease-in-out border border-orange-200/10"
              style={{background: '#181510'}}
            >
              <div 
                className="p-6 cursor-pointer hover:bg-gray-700 flex items-center justify-between"
                onClick={() => toggleQuestion(item.id)}
              >
                <h3 className="text-lg md:text-xl font-bold">{item.question}</h3>
                <svg 
                  className={`w-6 h-6 transition-transform duration-300 ${openId === item.id ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <div 
                className={`px-6 transition-all duration-300 ease-in-out overflow-hidden ${
                  openId === item.id ? 'max-h-[500px] pb-6' : 'max-h-0'
                }`}
              >
                <p className="text-gray-400 leading-relaxed pt-4">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Question;