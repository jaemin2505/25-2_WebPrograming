import { useEffect, useState } from 'react';

const slides = [
    '/hero/arima01.jpg',
    '/hero/atami01.jpg',
    '/hero/beppu01.jpg',
    '/hero/dogo01.jpg',
    '/hero/gero01.jpg',
    '/hero/ginzan01.jpg',
    '/hero/hakone01.jpg',
    '/hero/ikaho01.jpg',
    '/hero/kinosaki01.jpg',
    '/hero/kurokawa01.jpg',
    '/hero/kusatsu01.jpg',
    '/hero/noboribetsu01.jpg',
    '/hero/shibu01.jpg',
    '/hero/shima01.jpg',
    '/hero/solaniwa01.jpg',
    '/hero/zao01.jpg',
];

export default function HeroSlider() {
    const [idx, setIdx] = useState(0);
    useEffect(() => {
        const t = setInterval(
            () => setIdx((i) => (i + 1) % slides.length), 5000
        );
        return () => clearInterval(t);
    }, []);

    return (
        <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
            {slides.map((src, i) => (
                <img
                    key={src}
                    src={src}
                    alt=""
                    className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-1000
            ${i === idx ? 'opacity-100' : 'opacity-0'}
          `}
                />
            ))}
        </div>
    );
}
