import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collectionCards = [
  { img: '/images/chaco.jpg', title: 'Signature Dark', desc: 'Deep roasted espresso, dark cherry, and a whisper of smoked sea salt. 72% Cacao.' },
  { img: '/images/one.jpg', title: 'Velvet Milk', desc: 'Creamy Alpine milk, rich caramel ribbons, and toasted hazelnut crunch.' },
  { img: '/images/two.jpg', title: 'Pure White', desc: 'Intense Madagascar vanilla bean intertwined with rich, melting cocoa butter.' },
  { img: '/images/three.jpg', title: 'Hazelnut Truffle', desc: 'Roasted Piedmont hazelnuts blended with our finest dark chocolate ganache.' },
  { img: '/images/four.jpg', title: 'Salted Caramel', desc: 'Liquid golden caramel infused with flakes of Cornish sea salt.' },
  { img: '/images/five.jpg', title: 'Raspberry Rose', desc: 'Tart wild raspberries paired with delicate notes of Bulgarian rose.' },
  { img: '/images/six.jpg', title: 'Pistachio Crunch', desc: 'Sicilian pistachios folded into silky smooth white chocolate.' },
  { img: '/images/seven.jpg', title: 'Midnight Espresso', desc: 'Bold dark roast coffee beans enrobed in intense 85% dark cacao.' },
];

export default function PostSections() {
  useEffect(() => {
    const postElements = gsap.utils.toArray('.post-fade-in');
    
    postElements.forEach((el) => {
      gsap.fromTo(el, 
        { autoAlpha: 0, y: 80 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <div className="post-sections">
      
      {/* 1. The Art of Crafting */}
      <section className="post-section split-section">
        <div className="split-text post-fade-in">
          <h3 className="section-title">A Century of <span className="highlight">Mastery</span></h3>
          <p>
            For over a hundred years, our <span className="highlight">master chocolatiers</span> have dedicated their lives to the pursuit of absolute perfection. Every single piece is meticulously handcrafted in our historic ateliers, ensuring a harmonious blend of pristine textures and deeply rich flavors that linger infinitely on the palate.
          </p>
          <p>
            We believe that true luxury takes time. From the careful roasting of the beans to the slow, 72-hour conching process, every step is a deliberate act of passion. The result is a chocolate that doesn't just taste extraordinary—it tells a story of <span className="highlight">uncompromising dedication</span>.
          </p>
        </div>
        <div className="split-image post-fade-in">
          <img src="/images/chacolate.jpg" alt="Crafting chocolate" />
        </div>
      </section>

      {/* 2. Sourced From Nature */}
      <section className="post-section parallax-section">
        <div className="parallax-bg" style={{ backgroundImage: 'url(/images/bg.jpg)' }}></div>
        <div className="parallax-content post-fade-in">
          <h3 className="section-title">Sourced from <span className="highlight">Pristine Nature</span></h3>
          <p>
            We travel the globe to the most remote rainforests of Ecuador and Madagascar to hand-select only the finest, <span className="highlight">ethically sourced cacao beans</span>. Combined with raw Sicilian almonds and pure Tahitian vanilla, our ingredients are a testament to the Earth's finest offerings.
          </p>
        </div>
      </section>

      {/* 3. The Collection */}
      <section className="post-section">
        <h3 className="section-title post-fade-in center-text">The <span className="highlight">Signature</span> Collection</h3>
        <p className="collection-intro post-fade-in center-text">
          Discover our award-winning symphony of flavors, each crafted to transport your senses into a realm of pure indulgence.
        </p>
        <div className="stacking-cards-container">
          {collectionCards.map((card, index) => (
            <div 
              className="stacked-card post-fade-in" 
              key={index}
              style={{ top: `calc(15vh + ${index * 20}px)` }}
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
                const rotateY = ((x - centerX) / centerX) * 10;
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
                // add transition to return smoothly, but we'll handle transition in css
              }}
            >
              <div className="stacked-card-img">
                <img src={card.img} alt={card.title} />
              </div>
              <div className="stacked-card-content">
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="luxury-footer post-fade-in">
        <h3 className="section-title">Join the <span className="highlight">Exclusive</span> Club</h3>
        <p>Subscribe for early access to limited editions and private tasting events.</p>
        <div className="newsletter">
          <input type="email" placeholder="YOUR EMAIL ADDRESS" />
          <button className="cta-button">Subscribe</button>
        </div>
        <div className="footer-links">
          <span>Instagram</span>
          <span>Twitter</span>
          <span>Contact</span>
        </div>
      </footer>
    </div>
  );
}
