"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { User, Store, Search, ShoppingCart } from "lucide-react";

const navItems = [
  { href: "/users/shop", icon: Store },
  { href: "/users/explore", icon: Search },
  { href: "/users/cart", icon: ShoppingCart },
  { href: "/users/account", icon: User },
];

export default function BottomBar() {
  const pathname = usePathname();

  return (
    // Conteneur global positionné au-dessus de la zone de sécurité mobile (safe-area)
    <div className="fixed bottom-4 left-0 right-0 z-50 w-full px-4 mb-safe">
      {/* La pilule en Verre Liquide */}
      <div className="mx-auto flex h-16 max-w-md items-center justify-around rounded-2xl border border-white/20 dark:border-zinc-800/30 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] px-2">
        
        {navItems.map((item) => {
          const Icon = item.icon;
          // Utilisation de .startsWith() pour que l'onglet reste actif dans les sous-pages (ex: /shop/produit-1)
          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex h-full flex-1 flex-col items-center justify-center"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              {/* Icône animée */}
              <motion.div
                animate={{ 
                  scale: active ? 1.15 : 1,
                  y: active ? -2 : 0 
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`flex items-center justify-center p-2 rounded-xl transition-colors duration-300 ${
                  active 
                    ? "text-[#53b075]" 
                    : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400"
                }`}
              >
                <Icon className="h-5 w-5 stroke-[1.8]" />
              </motion.div>

              {/* Le point "Goutte Liquide" (Liquid Blob) */}
              {active && (
                <motion.div
                  layoutId="liquid-dot"
                  className="absolute bottom-2 h-1.5 w-1.5 rounded-full bg-[#53b075] shadow-[0_0_8px_rgba(83,176,117,0.6)]"
                  // Physique de ressort très réactive et élastique (effet goutte d'eau)
                  transition={{ 
                    type: "spring", 
                    stiffness: 380, 
                    damping: 20,
                    mass: 0.8
                  }}
                />
              )}
            </Link>
          );
        })}
        
      </div>
    </div>
  );
}