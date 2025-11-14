
import React, { useState, useEffect, ReactNode } from 'react';

const Star: React.FC<{ style: React.CSSProperties }> = ({ style }) => <div className="star" style={style}></div>;

const GalaxyBackground: React.FC = () => {
    // Fix: Replaced `JSX.Element` with `React.ReactElement` to avoid "Cannot find namespace 'JSX'" error.
    const [stars, setStars] = useState<React.ReactElement[]>([]);

    useEffect(() => {
        const generateStars = () => {
            const newStars = [];
            const numStars = window.innerWidth > 768 ? 150 : 75;
            for (let i = 0; i < numStars; i++) {
                const style: React.CSSProperties = {
                    left: `${Math.random() * 100}vw`,
                    top: `${Math.random() * 100}vh`,
                    width: `${Math.random() * 2 + 1}px`,
                    height: `${Math.random() * 2 + 1}px`,
                    animationDuration: `${Math.random() * 5 + 4}s`, // Slower, more varied twinkle
                    animationDelay: `${Math.random() * 4}s`,
                };
                newStars.push(<Star key={i} style={style} />);
            }
            setStars(newStars);
        };

        generateStars();
        window.addEventListener('resize', generateStars);
        return () => window.removeEventListener('resize', generateStars);
    }, []);

    return (
        <div className="galaxy-bg">
            {stars}
            <div className="nebula nebula-1"></div>
            <div className="nebula nebula-2"></div>
            <div className="nebula nebula-3"></div>
        </div>
    );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-gray-600 sticky top-0 bg-gray-800">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </div>
        <div className="p-6 text-gray-300">
          {children}
        </div>
      </div>
    </div>
  );
};


const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  const navLinks = ["About", "Contact", "Guide", "Privacy Policy", "Terms of Service", "DMCA"];
  
  return (
    <div className="relative min-h-screen bg-transparent text-gray-200">
      <GalaxyBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="bg-black/30 backdrop-blur-sm border-b border-gray-800/50 sticky top-0 z-20">
            <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div className="text-2xl font-bold text-white tracking-wider">
                    <a href="/">Holiday<span className="text-cyan-400">Calc</span></a>
                </div>
                <div className="hidden md:flex items-center space-x-4">
                    {navLinks.slice(0, 3).map(link => (
                         <button key={link} onClick={() => setActiveModal(link)} className="text-gray-300 hover:text-white transition-colors">{link}</button>
                    ))}
                </div>
            </nav>
        </header>

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-black/30 backdrop-blur-sm border-t border-gray-800/50 py-8 text-center text-gray-400">
          <div className="container mx-auto px-4">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4">
                  {navLinks.map(link => (
                      <button key={link} onClick={() => setActiveModal(link)} className="hover:text-white transition-colors text-sm">{link}</button>
                  ))}
              </div>
              <div className="mb-4">
                  <p>Contact: <a href="mailto:hsini.web@gmail.com" className="hover:text-white">hsini.web@gmail.com</a> | <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">doodax.com</a></p>
              </div>
              <p className="font-bold text-lg" style={{color: '#FFD700'}}>
                  Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="hover:underline">HSINI MOHAMED</a>
              </p>
          </div>
        </footer>
      </div>

      <Modal isOpen={activeModal === "About"} onClose={() => setActiveModal(null)} title="About Us">
        <p>This US Public Holiday Calendar is a high-performance web application designed to provide instant and accurate federal holiday information. Built with React and pure JavaScript, it relies on internal logic based on official federal rules to calculate holiday dates, ensuring reliability without external dependencies.</p>
      </Modal>
      <Modal isOpen={activeModal === "Contact"} onClose={() => setActiveModal(null)} title="Contact">
        <p>For inquiries, please reach out via email at <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a> or visit our website at <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">doodax.com</a>.</p>
      </Modal>
      <Modal isOpen={activeModal === "Guide"} onClose={() => setActiveModal(null)} title="User Guide">
        <p>Simply enter a year into the input field to see a complete list of US Federal Holidays for that year. The calendar automatically calculates all fixed-date holidays (like Christmas) and floating holidays (like Thanksgiving) based on their specific rules.</p>
      </Modal>
      <Modal isOpen={activeModal === "Privacy Policy"} onClose={() => setActiveModal(null)} title="Privacy Policy">
        <p>We respect your privacy. This application does not collect, store, or share any personal data from its users. All calculations are performed client-side in your browser.</p>
      </Modal>
      <Modal isOpen={activeModal === "Terms of Service"} onClose={() => setActiveModal(null)} title="Terms of Service">
        <p>This tool is provided for informational purposes only. While we strive for accuracy, we do not guarantee the correctness of the information provided. Use of this service is at your own risk.</p>
      </Modal>
      <Modal isOpen={activeModal === "DMCA"} onClose={() => setActiveModal(null)} title="DMCA Policy">
        <p>We respect the intellectual property rights of others. If you believe that any content on this site infringes upon your copyright, please contact us with a valid DMCA notice at <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a>.</p>
      </Modal>
    </div>
  );
};

export default Layout;