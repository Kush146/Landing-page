import Image from "next/image";

/**
 * ProductsGrid Component
 * Grid display of core products with hover effects
 * Each product card shows image, name, description, tags, and price
 */

interface ProductTag {
  icon: string;
  label: string;
}

interface Product {
  name: string;
  description: string;
  price: string;
  pricePerDay: string;
  image: string;
  tags: ProductTag[];
  isBestseller?: boolean;
  /** Crop & zoom image to fill area (for 1st & 4th) */
  imageZoom?: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const zoom = product.imageZoom;
  return (
  <div className="group bg-white dark:bg-surface-dark border border-slate-100 dark:border-zinc-800 rounded-2xl p-4 transition-all duration-300 hover:shadow-2xl hover:border-slate-200 dark:hover:border-zinc-700">
    <div className="bg-slate-50 dark:bg-zinc-900 rounded-xl p-8 mb-6 relative overflow-hidden">
      <div className="relative h-48 w-full">
        <Image
          alt={product.name}
          fill
          className={`mix-blend-multiply dark:mix-blend-normal transition-transform duration-500 ${
            zoom
              ? "object-cover object-center scale-110 group-hover:scale-[1.2]"
              : "object-contain group-hover:scale-110"
          }`}
          src={product.image}
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      {product.isBestseller && (
        <div className="absolute top-4 left-4 bg-primary text-white text-[10px] px-2 py-1 font-bold rounded uppercase">
          Bestseller
        </div>
      )}
    </div>
    <h4 className="font-bold text-lg mb-2">{product.name}</h4>
    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
      {product.description}
    </p>
    <div className="flex gap-4 mb-4 text-[10px] font-semibold text-slate-400 uppercase">
      {product.tags.map((tag) => (
        <span key={tag.label} className="flex items-center gap-1">
          <span className="material-icons-outlined text-xs text-primary">
            {tag.icon}
          </span>
          {tag.label}
        </span>
      ))}
    </div>
    <div className="flex items-center justify-between border-t border-slate-100 dark:border-zinc-800 pt-4">
      <div>
        <p className="text-xl font-black">{product.price}</p>
        <p className="text-[10px] text-slate-400">{product.pricePerDay}</p>
      </div>
      <a
        className="px-4 py-2 border border-slate-200 dark:border-zinc-700 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
        href="#"
      >
        Shop Now{" "}
        <span className="material-icons-outlined text-sm">arrow_forward</span>
      </a>
    </div>
  </div>
  );
};

const ProductsGrid = () => {
  const products: Product[] = [
    {
      name: "UN-LOCK+",
      description:
        "Horserace performance muscle formula for endurance, fatigue and recovery.",
      price: "$149.00",
      pricePerDay: "$0.75 per day",
      image: "/images/1st.png",
      tags: [
        { icon: "fitness_center", label: "Endurance" },
        { icon: "bolt", label: "Recovery" },
      ],
      isBestseller: true,
      imageZoom: true,
    },
    {
      name: "Flexify-HA",
      description:
        "Joint support formula for cartilage, flexibility and joint health.",
      price: "$149.00",
      pricePerDay: "$0.75 per day",
      image: "/images/2nd.png",
      tags: [{ icon: "accessibility_new", label: "Joint Health" }],
    },
    {
      name: "EPO-Equine",
      description:
        "All-natural blood builder optimises oxygen levels for peak performance.",
      price: "$149.00",
      pricePerDay: "$0.75 per day",
      image: "/images/3rd.png",
      tags: [{ icon: "air", label: "Oxygen Levels" }],
    },
    {
      name: "Bleeder Shield",
      description:
        "One-of-a-kind respiratory formula. Now comes in a powder.",
      price: "$149.00",
      pricePerDay: "$0.75 per day",
      image: "/images/4.png",
      tags: [{ icon: "masks", label: "Lungs Support" }],
      imageZoom: true,
    },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-display font-black mb-4">
            Our <span className="text-primary italic">Core</span> Products
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Keep your horse race-ready with our all-natural, performance-enhancing
            solutions.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200" aria-label="Previous products">
            <span className="material-icons-outlined">chevron_left</span>
          </button>
          <button className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200" aria-label="Next products">
            <span className="material-icons-outlined">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductsGrid;
