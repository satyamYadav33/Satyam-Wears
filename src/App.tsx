import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Snowflake,
  Menu,
  X,
  Star,
  Heart,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

// NOTE: This is a single-file React + Tailwind blueprint for the Satyam Wear site UI.
// In a real Vite project, split into src/components/* and src/pages/* files.
// Tailwind config should define custom warm brand colors (e.g. brand-red, brand-cream).

// ---------------- MOCK DATA ----------------

const products = [
  {
    id: "snug-hoodie",
    name: "Snug Cloud Hoodie Set",
    price: 1299,
    rating: 4.8,
    age: "3-5 Yrs",
    sizeRange: "2-6 Yrs",
    badge: "New Winter '25",
    image:
      "https://images.pexels.com/photos/3933024/pexels-photo-3933024.jpeg?auto=compress&cs=tinysrgb&w=800",
    warmth: "-5°C Ready",
  },
  {
    id: "polar-jacket",
    name: "Polar Hug Puffer Jacket",
    price: 1599,
    rating: 4.7,
    age: "6-8 Yrs",
    sizeRange: "4-10 Yrs",
    badge: "Bestseller",
    image:
      "https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg?auto=compress&cs=tinysrgb&w=800",
    warmth: "0°C Ready",
  },
  {
    id: "tiny-thermals",
    name: "Tiny Toasty Thermals (2-pack)",
    price: 899,
    rating: 4.6,
    age: "1-3 Yrs",
    sizeRange: "0-4 Yrs",
    badge: "Parent Favourite",
    image:
      "https://images.pexels.com/photos/3933073/pexels-photo-3933073.jpeg?auto=compress&cs=tinysrgb&w=800",
    warmth: "Layering Essential",
  },
];

const testimonials = [
  {
    name: "Neha, Ludhiana",
    text: "Satyam Wear jackets kept my twins warm even on the coldest foggy mornings. Super soft and easy to wash!",
  },
  {
    name: "Ankit, Delhi",
    text: "Gifted a hoodie set to my niece – she refused to take it off. The colours and fit are perfect for kids.",
  },
  {
    name: "Priya, Chandigarh",
    text: "We trusted Satyam in the local market for years. So happy they're now online – same comfort, easier shopping.",
  },
];

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

// ---------------- SMALL UI COMPONENTS ----------------

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-rose-100/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-700">
    {children}
  </span>
);

const RatingStars: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div className="flex items-center gap-0.5 text-[10px] text-amber-700">
      {stars.map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            rating >= star ? "fill-amber-400 text-amber-400" : "text-amber-200"
          }`}
        />
      ))}
      <span className="ml-1 text-[10px] text-amber-800">{rating.toFixed(1)}</span>
    </div>
  );
};

const QuantityInput: React.FC<{
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
}> = ({ value, onChange, min = 1, max = 10 }) => {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-sm text-amber-900">
      <button
        type="button"
        onClick={dec}
        aria-label="Decrease quantity"
        className="px-1 text-xs disabled:opacity-30"
        disabled={value <= min}
      >
        -
      </button>
      <span className="mx-2 w-6 text-center text-xs font-semibold">{value}</span>
      <button
        type="button"
        onClick={inc}
        aria-label="Increase quantity"
        className="px-1 text-xs disabled:opacity-30"
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
};

// ---------------- PRODUCT CARD ----------------

const ProductCard: React.FC<{ product: (typeof products)[number] }> = ({ product }) => {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-cream-50/90 p-3 shadow-[0_14px_40px_rgba(148,114,93,0.15)] ring-1 ring-amber-100"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-orange-50 via-rose-50 to-amber-50">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          <Badge>{product.badge}</Badge>
          <span className="inline-flex items-center rounded-full bg-amber-900/90 px-2 py-0.5 text-[10px] font-medium text-amber-50">
            {product.warmth}
          </span>
        </div>
        <button
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-rose-400 shadow-md transition hover:text-rose-600"
        >
          <Heart className="h-4 w-4" />
        </button>
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-rose-600 px-3 py-1.5 text-[11px] font-semibold text-rose-50 shadow-md transition group-hover:bg-rose-700"
        >
          Quick View
          <ChevronRight className="ml-1 h-3 w-3" />
        </motion.button>
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-sm font-semibold text-brown-900">{product.name}</h3>
        <p className="mt-0.5 text-[11px] text-brown-500">Ideal for {product.age}</p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-base font-bold text-rose-700">{formatPrice(product.price)}</p>
          <RatingStars rating={product.rating} />
        </div>
        <Link
          to={`/product/${product.id}`}
          className="mt-3 inline-flex items-center justify-center rounded-2xl bg-brown-900 px-3 py-2 text-[11px] font-semibold text-amber-50 shadow-md transition hover:bg-brown-800"
        >
          Add to Cart
          <ShoppingBag className="ml-1.5 h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
};

// ---------------- LAYOUT & NAV ----------------

const Header: React.FC<{ onCartClick: () => void }> = ({ onCartClick }) => {
  const [open, setOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-100/60 bg-gradient-to-b from-rose-50/95 via-cream-50/95 to-amber-50/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-amber-400 to-orange-300 shadow-lg shadow-rose-200/80">
            <Snowflake className="h-5 w-5 text-cream-50" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-black tracking-tight text-brown-900">Satyam Wear</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brown-500">
              Kids Winter Comfort
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-medium text-brown-700 md:flex">
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `hover:text-rose-700 ${isActive ? "text-rose-700" : "text-brown-700"}`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-rose-700 ${isActive ? "text-rose-700" : "text-brown-700"}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/support"
            className={({ isActive }) =>
              `hover:text-rose-700 ${isActive ? "text-rose-700" : "text-brown-700"}`
            }
          >
            Support
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `hover:text-rose-700 ${isActive ? "text-rose-700" : "text-brown-700"}`
            }
          >
            Blog
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onCartClick}
            className="relative inline-flex items-center rounded-full bg-brown-900 px-3 py-1.5 text-xs font-semibold text-amber-50 shadow-md hover:bg-brown-800"
          >
            <ShoppingBag className="mr-1.5 h-3.5 w-3.5" />
            Cart
            <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-300 text-[10px] font-bold text-brown-900">
              2
            </span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex rounded-full border border-amber-200 bg-cream-50 p-2 text-brown-800 md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden"
          >
            <div className="space-y-1 border-t border-amber-100 bg-cream-50 px-4 py-3 text-xs font-medium text-brown-800">
              <Link to="/shop" className="block py-1">
                Shop
              </Link>
              <Link to="/about" className="block py-1">
                About Us
              </Link>
              <Link to="/support" className="block py-1">
                Support
              </Link>
              <Link to="/blog" className="block py-1">
                Blog
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

const CartDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const subtotal = products[0].price + products[1].price;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            aria-label="Cart"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-cream-50 shadow-[0_0_40px_rgba(0,0,0,0.18)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100" }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="flex items-center justify-between border-b border-amber-100 px-4 py-3">
              <h2 className="text-sm font-semibold text-brown-900">Your Cozy Cart</h2>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="rounded-full bg-amber-100 p-1.5 text-brown-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
              {products.slice(0, 2).map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-2xl bg-white p-3 shadow-[0_8px_24px_rgba(180,140,100,0.16)]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 flex-shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <p className="line-clamp-2 text-[11px] font-semibold text-brown-900">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-brown-500">Size: 3-4 Yrs</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-rose-700">
                        {formatPrice(product.price)}
                      </span>
                      <QuantityInput value={1} onChange={() => {}} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-amber-100 px-4 py-3 text-xs">
              <div className="flex items-center justify-between text-brown-800">
                <span>Subtotal</span>
                <span className="text-sm font-bold text-rose-700">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[10px] text-brown-500">
                Shipping, taxes, and discounts calculated at checkout.
              </p>
              <Link
                to="/checkout"
                onClick={onClose}
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-brown-900 px-4 py-2 text-[11px] font-semibold text-amber-50 shadow-md hover:bg-brown-800"
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartOpen, setCartOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-cream-50 to-rose-50 text-brown-900">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        {children}
      </main>
      <footer className="border-t border-amber-100 bg-cream-50 py-6 text-[11px] text-brown-600">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Satyam Wear. Keeping little hearts warm for 15 years.
          </p>
          <div className="flex items-center gap-3">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>WhatsApp</span>
          </div>
        </div>
      </footer>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

// ---------------- PAGES ----------------

const HomePage: React.FC = () => {
  const [testimonialIndex, setTestimonialIndex] = React.useState(0);
  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="space-y-12">
      {/* HERO */}
      <section className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3 py-1 text-[10px] font-medium text-amber-900"
          >
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-cream-50">
              15+
            </span>
            Serving kids' comfort for 15 years – now online.
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-4 text-3xl font-serif text-brown-900 sm:text-4xl lg:text-5xl"
          >
            Wrap your little one in
            <span className="bg-gradient-to-r from-rose-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              {" "}
              winter hugs.
            </span>
          </motion.h1>
          <p className="mt-3 max-w-xl text-sm text-brown-700">
            Satyam Wear brings trusted market-favourite kids' winter wear online.
            Soft fabrics, safe stitches, and styles kids love – made for chilly
            school mornings and cozy family nights.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <Link
              to="/shop"
              className="inline-flex items-center rounded-full bg-rose-600 px-5 py-2.5 font-semibold text-cream-50 shadow-[0_16px_40px_rgba(225,110,90,0.45)] hover:bg-rose-700"
            >
              Shop Winter Collection
              <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
            <a
              href="#legacy"
              className="inline-flex items-center rounded-full border border-amber-200 bg-cream-50 px-4 py-2 text-brown-800 hover:border-amber-300"
            >
              Why parents trust us
            </a>
          </div>
        </div>
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-100 via-rose-100 to-cream-100 shadow-[0_32px_80px_rgba(148,114,93,0.35)]"
          >
            <div className="relative h-80 w-full overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(226,171,135,0.3),_transparent_70%)]" />
              <img
                src="https://images.pexels.com/photos/3933023/pexels-photo-3933023.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Happy kids in cozy winter wear"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown-900/20 via-transparent to-white/20" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-white/90 px-3 py-2 text-[11px] text-brown-800 shadow-lg">
              <p className="font-semibold">Winter School-Ready</p>
              <p className="text-[10px] text-brown-500">Layered looks that still let kids move & play.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Seasonal collections */}
      <section className="space-y-4" aria-label="Seasonal collections">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-brown-900">This Season's Warmest Picks</h2>
          <Link
            to="/shop"
            className="text-[11px] font-medium text-rose-700 hover:text-rose-800"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Brand legacy */}
      <section
        id="legacy"
        className="grid gap-6 rounded-[2rem] bg-gradient-to-r from-brown-900 via-brown-800 to-rose-900 p-6 text-cream-50 md:grid-cols-[1.3fr_1fr] md:items-center"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-200">
            15 Years of Winter Stories
          </p>
          <h2 className="mt-2 text-xl font-serif">From local market favourite to your screen</h2>
          <p className="mt-2 text-[13px] text-amber-50/90">
            Satyam Wear started as a small stall filled with tiny sweaters and
            big parent smiles. Over 15 winters, we've dressed thousands of kids
            across North India – and listened closely to every mom, dad, nani
            and maasi who wanted "just a little more warmth".
          </p>
          <ul className="mt-3 space-y-1.5 text-[12px] text-amber-50/90">
            <li>• Fabrics handpicked for warmth without itching.</li>
            <li>• Sizes trialled on real kids, not just charts.</li>
            <li>• Designs that survive school, spills, and snowball fights.</li>
          </ul>
        </div>
        <div className="mt-2 space-y-3 text-[11px]">
          <div className="rounded-2xl bg-brown-700/60 p-3 shadow-lg shadow-brown-900/40">
            <p className="text-2xl font-black">50K+</p>
            <p className="text-amber-100">Tiny customers kept warm.</p>
          </div>
          <div className="rounded-2xl bg-rose-700/60 p-3 shadow-lg shadow-rose-900/40">
            <p className="text-2xl font-black">15</p>
            <p className="text-amber-100">Winters of offline trust.</p>
          </div>
        </div>
      </section>

      {/* Testimonials carousel */}
      <section className="space-y-4" aria-label="Customer testimonials">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-brown-900">Parents who feel the warmth</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevTestimonial}
              className="rounded-full border border-amber-200 bg-white p-1.5 text-brown-700"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              className="rounded-full border border-amber-200 bg-white p-1.5 text-brown-700"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-[0_14px_40px_rgba(148,114,93,0.18)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm text-brown-800">
                "{testimonials[testimonialIndex].text}"
              </p>
              <p className="mt-2 text-[12px] font-semibold text-rose-700">
                {testimonials[testimonialIndex].name}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

const ShopPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-serif text-brown-900">Shop Winter Wear</h1>
        <p className="text-[13px] text-brown-600">
          Choose by age, size, and colour – every piece is made to cuddle your
          child in warmth.
        </p>
      </header>
      <div className="flex flex-col gap-5 md:flex-row">
        <aside className="w-full rounded-2xl bg-white p-4 text-[11px] text-brown-800 shadow-sm ring-1 ring-amber-100 md:w-56">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brown-500">
              Filters
            </p>
            <button className="text-[10px] text-rose-600">Reset</button>
          </div>
          <div className="mt-3 space-y-3">
            <div>
              <p className="mb-1 text-[11px] font-semibold">Age</p>
              {['0-2 Yrs', '3-5 Yrs', '6-8 Yrs'].map((label) => (
                <label key={label} className="mt-0.5 flex items-center gap-2">
                  <input type="checkbox" className="h-3 w-3 rounded border-brown-400" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold">Colour</p>
              <div className="flex flex-wrap gap-1.5">
                {["#f97373", "#facc15", "#38bdf8", "#a3e635"].map((c) => (
                  <button
                    key={c}
                    className="h-4 w-4 rounded-full border border-amber-200"
                    style={{ backgroundColor: c }}
                    aria-label="Filter by colour"
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold">Price</p>
              <input type="range" min={499} max={2499} className="w-full" />
              <div className="mt-0.5 flex justify-between text-[10px] text-brown-500">
                <span>₹499</span>
                <span>₹2499+</span>
              </div>
            </div>
          </div>
        </aside>
        <section className="flex-1 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-brown-600">
            <span>Showing {products.length} of 60 products</span>
            <label className="inline-flex items-center gap-1">
              Sort by
              <select className="rounded-full border border-amber-200 bg-white px-2 py-1 text-[11px]">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const ProductDetailPage: React.FC = () => {
  const product = products[0];
  const [qty, setQty] = React.useState(1);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <section aria-label="Product gallery" className="space-y-3">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-amber-100 via-cream-100 to-rose-100 shadow-[0_24px_60px_rgba(148,114,93,0.3)]">
          <img
            src={product.image}
            alt={product.name}
            className="h-80 w-full cursor-zoom-in object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown-900/10 via-transparent to-white/10" />
          <button
            className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-brown-800 shadow-md"
          >
            360° View (coming soon)
          </button>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <button
              key={i}
              className="flex h-16 flex-1 items-center justify-center rounded-2xl bg-white text-[10px] text-brown-500 shadow-sm"
            >
              Angle {i + 1}
            </button>
          ))}
        </div>
      </section>
      <section className="space-y-4" aria-label="Product information">
        <div>
          <Badge>New Season</Badge>
          <h1 className="mt-2 text-xl font-serif text-brown-900">{product.name}</h1>
          <RatingStars rating={product.rating} />
        </div>
        <div className="flex items-end gap-3">
          <p className="text-2xl font-black text-rose-700">{formatPrice(product.price)}</p>
          <p className="text-xs text-brown-500">
            Inclusive of all taxes • Free shipping above ₹999
          </p>
        </div>
        <p className="text-[13px] text-brown-700">
          A super-soft hoodie set lined with brushed fleece inside to hug your
          child in warmth. Cozy enough for foggy school mornings yet breathable
          so they can play, run, and laugh without sweating.
        </p>
        <div className="rounded-2xl bg-white p-3 text-[12px] shadow-sm ring-1 ring-amber-100">
          <div className="flex items-center justify-between">
            <span className="text-brown-700">Size</span>
            <button className="text-[11px] font-semibold text-rose-700">
              Size Guide
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["2-3 Yrs", "3-4 Yrs", "4-5 Yrs", "5-6 Yrs"].map((s) => (
              <button
                key={s}
                className="rounded-full border border-amber-200 bg-cream-50 px-3 py-1 text-[11px] text-brown-800 hover:border-rose-400"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-brown-700">Quantity</span>
          <QuantityInput value={qty} onChange={setQty} />
        </div>
        <div className="flex gap-3 pt-1">
          <button className="flex-1 rounded-2xl bg-rose-600 px-4 py-2 text-xs font-semibold text-cream-50 shadow-[0_14px_40px_rgba(225,110,90,0.4)] hover:bg-rose-700">
            Add to Cart
          </button>
          <button className="flex-1 rounded-2xl border border-amber-200 bg-cream-50 px-4 py-2 text-xs font-semibold text-brown-800">
            Buy Now
          </button>
        </div>
        <div className="space-y-2 rounded-2xl bg-white p-3 text-[11px] shadow-sm ring-1 ring-amber-100">
          <p className="font-semibold text-brown-800">Why kids love it</p>
          <ul className="space-y-1 text-brown-600">
            <li>• Brushed fleece inside for extra snuggle factor.</li>
            <li>• Tagless neck for itch-free comfort.</li>
            <li>• Ribbed cuffs to block chilly winds.</li>
          </ul>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-brown-800">
            You might also like
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {products.slice(1).map((rel) => (
              <Link
                key={rel.id}
                to={`/product/${rel.id}`}
                className="flex items-center gap-2 rounded-xl bg-white p-2 shadow-sm ring-1 ring-amber-100"
              >
                <img
                  src={rel.image}
                  alt={rel.name}
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <div>
                  <p className="line-clamp-2 font-medium text-brown-800">
                    {rel.name}
                  </p>
                  <p className="text-[10px] text-rose-700">
                    {formatPrice(rel.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <h1 className="text-2xl font-serif text-brown-900">Our 15-year cozy journey</h1>
          <p className="mt-2 text-[13px] text-brown-700">
            Satyam Wear began as a humble winter stall in the bustling lanes of
            Ludhiana. Parents came back every year – often with new babies –
            asking for "the same soft sweaters as last time".
          </p>
          <p className="mt-2 text-[13px] text-brown-700">
            Today, we bring that same trusted quality online so you can shop
            from your sofa while your little one naps.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100">
          <p className="font-semibold text-brown-800">Milestones</p>
          <ul className="mt-2 space-y-1 text-brown-600">
            <li>• 2010 – First winter stall opens.</li>
            <li>• 2014 – Expanded to full kids' winter collection.</li>
            <li>• 2019 – 25,000+ kids dressed across Punjab.</li>
            <li>• 2025 – Satyam Wear goes online.</li>
          </ul>
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-brown-900">Meet the team</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Satyam (Founder)", "Meera (Design)", "Rohan (Operations)"].map(
            (member) => (
              <article
                key={member}
                className="flex flex-col items-center rounded-2xl bg-white p-4 text-center text-[11px] shadow-sm ring-1 ring-amber-100"
              >
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-200 via-rose-200 to-cream-200" />
                <p className="mt-2 font-semibold text-brown-900">{member}</p>
                <p className="mt-1 text-brown-600">
                  Loves hearing stories from parents and testing new fabrics for
                  extra softness.
                </p>
              </article>
            )
          )}
        </div>
      </section>
    </div>
  );
};

const SupportPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-serif text-brown-900">We’re here to help</h1>
        <p className="mt-2 text-[13px] text-brown-700">
          From size doubts to delivery questions, our support team replies
          within 24 hours.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3 rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100">
          <h2 className="text-xs font-semibold text-brown-900">FAQ</h2>
          <details className="group rounded-xl bg-cream-50 p-3">
            <summary className="cursor-pointer text-brown-800">
              How long does shipping take?
            </summary>
            <p className="mt-1 text-brown-600">
              Orders within North India usually reach in 3–6 working days,
              depending on your pin code.
            </p>
          </details>
          <details className="group rounded-xl bg-cream-50 p-3">
            <summary className="cursor-pointer text-brown-800">
              What is your return policy?
            </summary>
            <p className="mt-1 text-brown-600">
              Unworn items with tags can be returned within 7 days of delivery.
              Please keep the original packaging.
            </p>
          </details>
          <details className="group rounded-xl bg-cream-50 p-3">
            <summary className="cursor-pointer text-brown-800">
              How do I choose the right size?
            </summary>
            <p className="mt-1 text-brown-600">
              Use our size guide or send your child’s age, height, and weight
              on WhatsApp – we’ll suggest the best fit.
            </p>
          </details>
        </div>
        <div className="space-y-3 rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100">
          <h2 className="text-xs font-semibold text-brown-900">Contact us</h2>
          <form className="space-y-2">
            <div>
              <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
                Your name
              </label>
              <input
                className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px] text-brown-900 outline-none"
                placeholder="Parent / Guardian name"
              />
            </div>
            <div>
              <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
                Email or phone
              </label>
              <input
                className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px] text-brown-900 outline-none"
                placeholder="We respond within 24 hours"
              />
            </div>
            <div>
              <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
                Message
              </label>
              <textarea
                className="min-h-[80px] w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px] text-brown-900 outline-none"
                placeholder="Tell us your question or what you need help with"
              />
            </div>
            <button className="mt-1 inline-flex w-full items-center justify-center rounded-2xl bg-brown-900 px-4 py-2 text-[11px] font-semibold text-amber-50 shadow-md hover:bg-brown-800">
              Send message
            </button>
            <p className="text-[10px] text-brown-500">
              Live chat widget and WhatsApp support coming soon.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

const CheckoutPage: React.FC = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <section className="space-y-3 rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100">
        <h1 className="text-sm font-semibold text-brown-900">Checkout</h1>
        <p className="text-[10px] text-brown-600">
          Guest checkout or login flow can be added here.
        </p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          <div>
            <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
              Full name
            </label>
            <input className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px]" />
          </div>
          <div>
            <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
              Email
            </label>
            <input className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px]" />
          </div>
          <div>
            <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
              Address
            </label>
            <input className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px]" />
          </div>
          <div>
            <label className="mb-0.5 block text-[10px] font-semibold text-brown-700">
              City & Pincode
            </label>
            <input className="w-full rounded-xl border border-amber-200 bg-cream-50 px-3 py-1.5 text-[11px]" />
          </div>
        </div>
        <div className="mt-2 rounded-2xl bg-cream-50 p-3">
          <p className="text-[10px] font-semibold text-brown-800">Payment methods</p>
          <p className="mt-1 text-[10px] text-brown-600">
            Razorpay / UPI / Cards integration placeholder.
          </p>
          <button className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-rose-600 px-4 py-2 text-[11px] font-semibold text-cream-50 shadow-[0_14px_40px_rgba(225,110,90,0.45)]">
            Pay securely
          </button>
        </div>
      </section>
      <section className="space-y-3 rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100">
        <h2 className="text-xs font-semibold text-brown-900">Order summary</h2>
        <div className="space-y-2">
          {products.slice(0, 2).map((p) => (
            <div key={p.id} className="flex items-center gap-2">
              <img
                src={p.image}
                alt={p.name}
                className="h-10 w-10 rounded-xl object-cover"
              />
              <div className="flex-1">
                <p className="line-clamp-1 text-[11px] font-semibold text-brown-900">
                  {p.name}
                </p>
                <p className="text-[10px] text-brown-500">Size: 3-4 Yrs • Qty: 1</p>
              </div>
              <span className="text-[11px] font-semibold text-rose-700">
                {formatPrice(p.price)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 space-y-1 border-t border-amber-100 pt-2 text-[11px]">
          <div className="flex justify-between text-brown-700">
            <span>Subtotal</span>
            <span>{formatPrice(products[0].price + products[1].price)}</span>
          </div>
          <div className="flex justify-between text-brown-700">
            <span>Shipping</span>
            <span className="text-emerald-700">Free above ₹999</span>
          </div>
          <div className="flex justify-between border-t border-amber-100 pt-1 text-[12px] font-semibold text-brown-900">
            <span>Total</span>
            <span>
              {formatPrice(Math.round((products[0].price + products[1].price) * 1.18))}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-serif text-brown-900">Winter tips for cozy kiddos</h1>
        <p className="mt-2 text-[13px] text-brown-700">
          Short, friendly reads for parents on keeping children warm, comfy, and
          happy all season.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <article
            key={i}
            className="flex flex-col rounded-2xl bg-white p-4 text-[11px] shadow-sm ring-1 ring-amber-100"
          >
            <div className="h-28 rounded-xl bg-gradient-to-br from-amber-100 via-cream-100 to-rose-100" />
            <h2 className="mt-2 text-[12px] font-semibold text-brown-900">
              {i === 1 && "How to layer kids' winter outfits the right way"}
              {i === 2 && "5 signs your child is too cold (and what to do)"}
              {i === 3 && "Wool vs fleece vs thermals – what to pick when"}
            </h2>
            <p className="mt-1 text-brown-600">
              Practical advice written by parents and paediatricians who live
              through real Indian winters.
            </p>
            <button className="mt-2 inline-flex items-center text-[10px] font-semibold text-rose-700">
              Read article
              <ChevronRight className="ml-1 h-3 w-3" />
            </button>
          </article>
        ))}
      </section>
      <section className="mt-4 rounded-2xl bg-gradient-to-r from-rose-600 via-amber-500 to-orange-400 p-4 text-center text-[11px] text-cream-50">
        <p className="text-xs font-semibold">
          Get cozy tips & first access to new collections
        </p>
        <p className="mt-1">Sign up and get a welcome 10% off for your little one’s first winter with us.</p>
        <form className="mt-3 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
          <input
            className="w-full max-w-xs rounded-full border border-amber-100 bg-cream-50/90 px-3 py-2 text-[11px] text-brown-900 outline-none"
            placeholder="Your email address"
          />
          <button className="inline-flex items-center rounded-full bg-brown-900 px-4 py-2 text-[11px] font-semibold text-amber-50 shadow-md">
            Join newsletter
          </button>
        </form>
      </section>
    </div>
  );
};

// ---------------- ROOT APP ----------------

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
