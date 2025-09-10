import React from 'react';

const LogoCloud: React.FC = () => {
    const logos = [
        { name: 'Slush', el: <span className="font-sans text-2xl tracking-widest">Slush</span> },
        { name: 'TradePort', el: <span className="font-sans text-3xl font-bold">TradePort</span> },
        { name: 'GivRep', el: <span className="font-serif text-3xl" style={{fontFamily: "'UnifrakturCook', cursive"}}>GivRep</span> },
        { name: 'Semicolon Africa', el: <span className="font-serif text-3xl italic">Semicolon Africa</span> },
        { name: 'Nexa', el: <div className="text-center scale-90">
            <div className="font-serif font-bold text-xl">Nexa</div>
            <div className="text-xs tracking-widest">Trading Terminal</div>
        </div> },
        { name: 'Escrow', el: <svg height="24" viewBox="0 0 116 100" className="fill-current"><path d="M57.5 0L115 100H0L57.5 0z" /></svg> },
    ];

    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className="bg-brand-dark py-4 sm:py-6">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-lg text-brand-gray tracking-wide">
                    Used by web3 companies & industries
                </h2>
                <div className="relative mt-6 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
                    <div className="flex whitespace-nowrap animate-marquee">
                        {duplicatedLogos.map((logo, index) => (
                            <div key={index} className="flex-shrink-0 w-64 mx-4 flex items-center justify-center h-12 text-gray-400 hover:text-white transition-colors duration-300">
                                {logo.el}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoCloud;