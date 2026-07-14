import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Home, LayoutGrid, ShoppingBag } from 'lucide-react';
import star21Logo from '../star21-logo-YkFXWVDn-removebg-preview.png';
import charcoalUtility from '../Image_generation_07_12_1158_03-removebg-preview.png';
import blueStripeShirt from '../2.png';
import creamTee from '../3.png';
import navyTee from '../4.png';
import scriptBlueShirt from '../5.png';
import paleBlueShirt from '../6-1.png';
import roseCamp from '../7.png';
import roseOvershirt from '../8.png';

type Direction = 'next' | 'prev';
type Role = 'center' | 'left' | 'right' | 'back';
type BagItem = {
  image: string;
  name: string;
  size: string;
  price: string;
};

const PRODUCTS = [
  { src: charcoalUtility, name: 'Charcoal Utility Shirt', category: 'Workwear', price: '$68', bg: '#08090A', panel: '#D0A04B', glow: '#6D7480' },
  { src: blueStripeShirt, name: 'Blue Stripe Long Sleeve', category: 'Oxford shirt', price: '$72', bg: '#06111A', panel: '#A8D7FF', glow: '#7FC8FF' },
  { src: creamTee, name: 'Cream Signature Tee', category: 'Graphic tee', price: '$34', bg: '#090807', panel: '#F1D985', glow: '#F7E7A9' },
  { src: navyTee, name: 'St. Lives Navy Tee', category: 'Graphic tee', price: '$32', bg: '#050608', panel: '#F2C15C', glow: '#2949B8' },
  { src: scriptBlueShirt, name: 'Script Camp Shirt', category: 'Printed shirt', price: '$60', bg: '#07111C', panel: '#B7E0FF', glow: '#A6D8FF' },
  { src: paleBlueShirt, name: 'Pale Blue Box Shirt', category: 'Short sleeve', price: '$58', bg: '#061019', panel: '#A9D8FF', glow: '#8CC9FF' },
  { src: roseCamp, name: 'Dust Rose Camp Shirt', category: 'Linen blend', price: '$62', bg: '#120D0D', panel: '#F3C06E', glow: '#E8909C' },
  { src: roseOvershirt, name: 'Rose Washed Overshirt', category: 'Layering shirt', price: '$74', bg: '#100A0A', panel: '#F0B76D', glow: '#F58A9B' },
] as const;

const SIZES = ['S', 'M', 'L', 'XL'];

const grainSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.08"/></svg>`,
);

export function ToonHubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(window.localStorage.getItem('star21-bag') || '[]') as BagItem[];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [notice, setNotice] = useState('Select a size, then add to bag.');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === 'undefined' ? false : window.innerWidth < 640,
  );

  const activeProduct = PRODUCTS[activeIndex];
  const bagTotal = bagItems.reduce((sum, item) => sum + Number(item.price.replace('$', '')), 0);

  useEffect(() => {
    [star21Logo, ...PRODUCTS.map((item) => item.src)].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('star21-bag', JSON.stringify(bagItems));
  }, [bagItems]);

  const roles = useMemo(() => {
    const total = PRODUCTS.length;
    return {
      center: activeIndex,
      left: (activeIndex + total - 1) % total,
      right: (activeIndex + 1) % total,
      back: (activeIndex + 2) % total,
    };
  }, [activeIndex]);

  const navigate = (direction: Direction) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) =>
      direction === 'next' ? (prev + 1) % PRODUCTS.length : (prev + PRODUCTS.length - 1) % PRODUCTS.length,
    );
    setNotice('Select a size, then add to bag.');
    window.setTimeout(() => setIsAnimating(false), 650);
  };

  const jumpToProduct = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setSelectedSize('M');
    setNotice('Select a size, then add to bag.');
    window.setTimeout(() => setIsAnimating(false), 650);
  };

  const addActiveToBag = () => {
    const item = {
      image: activeProduct.src,
      name: activeProduct.name,
      size: selectedSize,
      price: activeProduct.price,
    };
    setBagItems((current) => [...current, item]);
    setIsBagOpen(true);
    setNotice(`${activeProduct.name} / ${selectedSize} added.`);
  };

  const getRole = (index: number): Role | null => {
    if (index === roles.center) return 'center';
    if (index === roles.left) return 'left';
    if (index === roles.right) return 'right';
    if (index === roles.back) return 'back';
    return null;
  };

  const getItemStyle = (role: Role): CSSProperties => {
    const sharedTransition =
      'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)';

    const base: CSSProperties = {
      position: 'absolute',
      transition: sharedTransition,
      willChange: 'transform, filter, opacity',
      aspectRatio: '9 / 16',
      overflow: 'visible',
      borderRadius: 8,
    };

    if (role === 'center') {
      return {
        ...base,
        transform: `translateX(-50%) scale(${isMobile ? 0.98 : 1})`,
        filter: `drop-shadow(0 0 24px ${activeProduct.glow}52) drop-shadow(0 34px 46px rgba(0,0,0,0.5))`,
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '64%' : '84%',
        bottom: isMobile ? '18%' : '0%',
      };
    }

    if (role === 'left' || role === 'right') {
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: `drop-shadow(0 0 14px ${activeProduct.glow}38) drop-shadow(0 18px 24px rgba(0,0,0,0.24))`,
        opacity: 0.76,
        zIndex: 10,
        left: role === 'left' ? (isMobile ? '14%' : '25%') : isMobile ? '86%' : '75%',
        height: isMobile ? '34%' : '48%',
        bottom: isMobile ? '31%' : '18%',
      };
    }

    return {
      ...base,
      transform: 'translateX(-50%) scale(1)',
      filter: 'blur(2px) drop-shadow(0 14px 20px rgba(0,0,0,0.2))',
      opacity: 0.22,
      zIndex: 5,
      left: '50%',
      height: isMobile ? '24%' : '34%',
      bottom: isMobile ? '38%' : '25%',
    };
  };

  return (
    <main
      data-od-id="star21-shopping-hero"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: activeProduct.bg,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', sans-serif",
      }}
      aria-label="Star 21 men's clothing shopping carousel"
    >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        <div
          data-od-id="grain-overlay"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 50,
            opacity: 0.34,
            backgroundImage: `url("data:image/svg+xml,${grainSvg}")`,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        <div
          data-od-id="ghost-text"
          className="pointer-events-none absolute inset-x-0 flex select-none items-center justify-center"
          style={{
            zIndex: 2,
            top: '17%',
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(88px, 28vw, 360px)',
            fontWeight: 900,
            color: activeProduct.panel,
            opacity: 0.28,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          STAR 21
        </div>

        <header
          data-od-id="site-header"
          className="absolute left-4 right-4 top-4 flex items-start justify-between sm:left-8 sm:right-8 sm:top-6"
          style={{ zIndex: 60, color: activeProduct.panel }}
        >
          <div data-od-id="brand-label" className="flex items-center gap-4 uppercase">
            <div className="grid h-20 w-20 place-items-center sm:h-24 sm:w-24">
              <img src={star21Logo} alt="Star 21 logo" className="h-full w-full object-contain" />
            </div>
            <div className="hidden flex-col leading-none sm:flex">
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(20px, 2vw, 32px)' }}>STAR 21</span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] text-white/75">MEN'S CLOTHING</span>
            </div>
          </div>

          <nav
            data-od-id="top-navigation"
            className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.18em] text-white/80 md:flex"
          >
            <button type="button" onClick={() => { window.location.href = 'items.html'; }} className="transition hover:text-white">
              New in
            </button>
            <button type="button" onClick={() => { window.location.href = 'items.html?filter=shirts'; }} className="transition hover:text-white">
              Shirts
            </button>
            <button type="button" onClick={() => { window.location.href = 'items.html?filter=tees'; }} className="transition hover:text-white">
              T-shirts
            </button>
            <button
              type="button"
              onClick={() => { window.location.href = 'cart.html'; }}
              className="flex items-center gap-2 transition hover:scale-105"
              style={{ color: activeProduct.panel }}
            >
              <ShoppingBag size={18} strokeWidth={2.2} />
              Bag {bagItems.length > 0 ? `(${bagItems.length})` : ''}
            </button>
          </nav>
        </header>

        {isBagOpen && (
          <aside
            data-od-id="bag-summary"
            className="absolute right-4 top-28 w-[320px] max-w-[calc(100vw-32px)] rounded-lg border p-4 text-white backdrop-blur-md sm:right-8"
            style={{
              zIndex: 70,
              borderColor: 'rgba(255,255,255,0.18)',
              backgroundColor: 'rgba(0,0,0,0.48)',
              boxShadow: '0 22px 60px rgba(0,0,0,0.32)',
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <strong className="text-sm uppercase tracking-[0.18em]" style={{ color: activeProduct.panel }}>
                Bag
              </strong>
              <button type="button" className="text-xs uppercase tracking-[0.16em] text-white/70" onClick={() => setIsBagOpen(false)}>
                Close
              </button>
            </div>
            {bagItems.length === 0 ? (
              <p className="text-sm text-white/70">Your bag is empty.</p>
            ) : (
              <>
                <div className="max-h-44 space-y-3 overflow-auto pr-1">
                  {bagItems.map((item, index) => (
                    <div key={`${item.name}-${item.size}-${index}`} className="flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-xs uppercase tracking-[0.16em] text-white/55">Size {item.size}</p>
                      </div>
                      <span style={{ color: activeProduct.panel }}>{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm" style={{ borderColor: 'rgba(255,255,255,0.14)' }}>
                  <span className="uppercase tracking-[0.16em] text-white/60">Subtotal</span>
                  <strong style={{ color: activeProduct.panel }}>${bagTotal}</strong>
                </div>
              </>
            )}
          </aside>
        )}

        <div data-od-id="product-stage" className="absolute inset-0" style={{ zIndex: 3 }}>
          <div
            data-od-id="product-focus-glow"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[54vh] w-[42vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: `radial-gradient(circle, ${activeProduct.glow}30 0%, ${activeProduct.panel}14 28%, transparent 58%)`,
              filter: 'blur(6px)',
              opacity: 0.46,
            }}
          />
          {PRODUCTS.map((item, index) => {
            const role = getRole(index);
            if (!role) return null;
            return (
              <div key={item.name} data-od-id={`product-item-${index + 1}`} style={getItemStyle(role)}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    inset: role === 'center' ? '-7% -12%' : '-6% -10%',
                    zIndex: 1,
                    background:
                      role === 'center'
                        ? `radial-gradient(circle, ${item.glow}42 0%, ${item.glow}1c 36%, transparent 62%)`
                        : `radial-gradient(circle, ${item.glow}2f 0%, transparent 58%)`,
                    filter: role === 'center' ? 'blur(14px)' : 'blur(9px)',
                    opacity: role === 'center' ? 0.58 : 0.36,
                    transform: 'translateY(8%)',
                  }}
                />
                <img
                  src={item.src}
                  alt={item.name}
                  draggable={false}
                  className="relative"
                  style={{
                    zIndex: 2,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    imageRendering: 'auto',
                  }}
                />
              </div>
            );
          })}
        </div>

        <section
          data-od-id="shopping-panel"
          className="absolute bottom-24 left-4 max-w-[360px] sm:bottom-12 sm:left-16 lg:bottom-20 lg:left-24"
          style={{ zIndex: 60 }}
        >
          <p
            data-od-id="collection-kicker"
            className="mb-2 text-sm font-bold uppercase tracking-[0.2em] sm:text-base"
            style={{ color: activeProduct.panel }}
          >
            Star 21 new drop
          </p>
          <h1
            data-od-id="product-title"
            className="mb-2 uppercase text-white"
            style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(34px, 4vw, 70px)', lineHeight: 0.95 }}
          >
            {activeProduct.name}
          </h1>
          <div data-od-id="product-meta" className="mb-4 flex items-center gap-4 text-sm text-white/80">
            <span>{activeProduct.category}</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <strong style={{ color: activeProduct.panel }}>{activeProduct.price}</strong>
          </div>
          <div data-od-id="size-selector" className="mb-5 flex gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setSelectedSize(size);
                  setNotice(`Size ${size} selected.`);
                }}
                className="grid h-10 w-10 place-items-center rounded-lg border text-xs font-bold text-white transition hover:scale-105"
                style={{
                  borderColor: selectedSize === size ? activeProduct.panel : 'rgba(255,255,255,0.32)',
                  backgroundColor: selectedSize === size ? `${activeProduct.panel}2f` : 'rgba(255,255,255,0.06)',
                  color: selectedSize === size ? activeProduct.panel : 'white',
                }}
                aria-pressed={selectedSize === size}
              >
                {size}
              </button>
            ))}
          </div>
          <div data-od-id="shopping-actions" className="flex items-center gap-3">
            <button
              type="button"
              onClick={addActiveToBag}
              className="inline-flex h-12 items-center gap-2 rounded-lg px-5 text-sm font-bold uppercase tracking-[0.12em] text-black transition hover:scale-[1.03]"
              style={{ backgroundColor: activeProduct.panel }}
            >
              <ShoppingBag size={18} strokeWidth={2.4} />
              Add to bag
            </button>
            <button
              data-od-id="previous-product"
              type="button"
              aria-label="Previous product"
              onClick={() => navigate('prev')}
              className="grid h-12 w-12 place-items-center rounded-full border-2 bg-transparent transition hover:scale-[1.08] hover:bg-white/10"
              style={{ borderColor: activeProduct.panel, color: activeProduct.panel }}
            >
              <ArrowLeft size={24} strokeWidth={2.25} aria-hidden="true" />
            </button>
            <button
              data-od-id="next-product"
              type="button"
              aria-label="Next product"
              onClick={() => navigate('next')}
              className="grid h-12 w-12 place-items-center rounded-full border-2 bg-transparent transition hover:scale-[1.08] hover:bg-white/10"
              style={{ borderColor: activeProduct.panel, color: activeProduct.panel }}
            >
              <ArrowRight size={24} strokeWidth={2.25} aria-hidden="true" />
            </button>
          </div>
          <p data-od-id="shopping-feedback" className="mt-4 min-h-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
            {notice}
          </p>
        </section>

        <button
          data-od-id="shop-link"
          type="button"
          onClick={() => { window.location.href = 'items.html'; }}
          className="absolute bottom-6 right-4 hidden items-center gap-3 no-underline opacity-95 transition-opacity hover:opacity-100 sm:bottom-12 sm:right-8 md:flex lg:bottom-20 lg:right-10"
          style={{
            zIndex: 60,
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(28px, 4vw, 58px)',
            color: activeProduct.panel,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textTransform: 'uppercase',
          }}
        >
          Shop now
          <ArrowRight className="h-8 w-8" strokeWidth={2.25} aria-hidden="true" />
        </button>

        <nav
          data-od-id="mobile-bottom-navigation"
          className="fixed bottom-4 left-1/2 z-[80] grid w-[min(338px,calc(100vw-24px))] -translate-x-1/2 grid-cols-3 gap-1 rounded-full border p-1 text-[11px] font-black uppercase tracking-[0.11em] text-white/72 backdrop-blur-xl md:hidden"
          style={{
            borderColor: 'rgba(255,255,255,0.16)',
            background: 'rgba(5,5,5,0.78)',
            boxShadow: '0 18px 52px rgba(0,0,0,0.48)',
          }}
          aria-label="Mobile shopping navigation"
        >
          <button
            type="button"
            className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-full text-black"
            style={{ backgroundColor: activeProduct.panel, boxShadow: `0 0 22px ${activeProduct.panel}42` }}
          >
            <Home size={18} strokeWidth={2.4} />
            Home
          </button>
          <button
            type="button"
            onClick={() => { window.location.href = 'items.html'; }}
            className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-full transition hover:bg-white/10"
          >
            <LayoutGrid size={18} strokeWidth={2.4} />
            Items
          </button>
          <button
            type="button"
            onClick={() => { window.location.href = 'cart.html'; }}
            className="flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-full transition hover:bg-white/10"
          >
            <ShoppingBag size={18} strokeWidth={2.4} />
            Bag {bagItems.length > 0 ? bagItems.length : ''}
          </button>
        </nav>

      </div>
    </main>
  );
}
