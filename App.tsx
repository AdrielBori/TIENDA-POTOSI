
import React, { useState, useMemo } from 'react';
import { Product, Category } from './types';
import { PRODUCTS, CATEGORIES, BANNERS, getWhatsAppLink } from './constants';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Todo');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'Todo' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pb-32">
      {/* iOS Status Bar Spacer */}
      <div className="h-10 w-full bg-background-light/90 dark:bg-background-dark/90 sticky top-0 z-50 ios-blur flex items-center justify-between px-6">
        <span className="text-sm font-bold opacity-80">9:41</span>
        <div className="flex gap-1.5 items-center opacity-80">
          <span className="material-icons-round text-sm">signal_cellular_alt</span>
          <span className="material-icons-round text-sm">wifi</span>
          <span className="material-icons-round text-sm rotate-90">battery_full</span>
        </div>
      </div>

      <header className="px-5 pb-4 bg-background-light/90 dark:bg-background-dark/90 sticky top-10 z-40 ios-blur">
        <div className="flex justify-between items-center py-4">
          <div>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-0.5">Bienvenido a</p>
            <h1 className="text-2xl font-extrabold tracking-tight">POTOSI <span className="text-primary">24HS</span></h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-100 dark:border-slate-700">
            <span className="material-icons-round text-primary">notifications</span>
          </button>
        </div>

        <div className="relative mt-2">
          <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border-none rounded-xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-primary/50 text-sm" 
            placeholder="¿Qué estás buscando hoy?" 
          />
        </div>
      </header>

      <main className="px-5 pt-4">
        {/* Category Tabs */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-slate-900 shadow-lg shadow-primary/20' 
                  : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Banners */}
        {activeCategory === 'Todo' && searchQuery === '' && (
          <div className="space-y-6 mb-8">
            {BANNERS.map((banner) => (
              <div 
                key={banner.id}
                onClick={() => setActiveCategory(banner.category)}
                className="relative h-64 w-full rounded-3xl overflow-hidden group shadow-xl cursor-pointer"
              >
                <img src={banner.image} alt={banner.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h2 className="text-2xl font-bold text-white mb-1">{banner.title}</h2>
                  <p className="text-white/80 text-sm mb-4">{banner.description}</p>
                  <button className="bg-primary hover:bg-white text-slate-900 font-bold py-2.5 px-6 rounded-xl text-sm transition-all flex items-center gap-2">
                    {banner.buttonText}
                    <span className="material-icons-round text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col group active:scale-[0.98] transition-all">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name} />
                {product.badge && (
                  <span className="absolute top-2.5 left-2.5 bg-primary/20 text-primary-700 dark:text-primary text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-primary font-extrabold text-lg mb-4">${product.price.toLocaleString('es-AR')}</p>
                <a 
                  href={getWhatsAppLink(`Hola Potosi 24HS! 👋 Quiero pedir el producto: ${product.name} ($${product.price})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 bg-primary text-slate-900 font-extrabold py-3 rounded-2xl hover:bg-whatsapp hover:text-white active:scale-95 transition-all text-xs shadow-md shadow-primary/10"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  PEDIR
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp Help Banner */}
        <div className="mt-12 bg-emerald-50 dark:bg-emerald-950/20 rounded-3xl p-8 border border-emerald-100 dark:border-emerald-900/50 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-whatsapp rounded-full flex items-center justify-center text-white mb-6 shadow-xl animate-bounce">
            <WhatsAppIcon className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-extrabold mb-2">¿Necesitas ayuda?</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 max-w-[250px]">
            Realiza tus pedidos directamente por WhatsApp y recibe atención personalizada al instante.
          </p>
          <a 
            href={getWhatsAppLink("Hola! Necesito ayuda con mi pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-whatsapp text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-whatsapp/30 active:scale-95 transition-all"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Chat con nosotros
          </a>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 ios-blur border-t border-slate-100 dark:border-slate-800 px-8 pb-8 pt-3 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <NavItem icon="home" label="Inicio" active />
          <NavItem icon="shopping_bag" label="Carrito" />
          <div className="relative -mt-16">
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary p-4 rounded-full shadow-2xl shadow-primary/40 border-[6px] border-background-light dark:border-background-dark flex items-center justify-center active:scale-90 transition-transform"
            >
              <WhatsAppIcon className="w-7 h-7 text-slate-900" />
            </a>
          </div>
          <NavItem icon="receipt_long" label="Pedidos" />
          <NavItem icon="person_outline" label="Perfil" />
        </div>
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <button className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>
    <span className="material-icons-round text-2xl">{icon}</span>
    <span className="text-[10px] font-extrabold">{label}</span>
  </button>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default App;
