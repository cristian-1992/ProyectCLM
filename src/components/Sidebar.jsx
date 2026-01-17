import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Home, Newspaper, Instagram, Facebook} from "lucide-react"; // npm install lucide-react

export default function Sidebar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    // Animación para los enlaces
    const linkVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.3 },
        }),
    };

    return (
        <>
            {/* 🔹 Botón hamburguesa/✕ siempre visible */}
            <motion.button
                onClick={toggleMenu}
                className="fixed top-4 left-4 z-[9999] p-3 rounded-md bg-blue-600 text-white focus:outline-none"
                initial={false}
                animate={menuOpen ? "open" : "closed"}
            >
                {/* Línea 1 */}
                <motion.div
                    variants={{
                        closed: { rotate: 0, y: 0 },
                        open: { rotate: 45, y: 6 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-0.5 bg-white mb-1"
                />
                {/* Línea 2 */}
                <motion.div
                    variants={{
                        closed: { opacity: 1 },
                        open: { opacity: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-0.5 bg-white mb-1"
                />
                {/* Línea 3 */}
                <motion.div
                    variants={{
                        closed: { rotate: 0, y: 0 },
                        open: { rotate: -45, y: -6 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-0.5 bg-white"
                />
            </motion.button>

            {/* 🔹 Menú lateral animado */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        {/* Fondo oscuro animado */}
                        <motion.div
                            key="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.6 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-black z-[9000]"
                            onClick={closeMenu}
                        />

                        {/* Contenedor del menú */}
                        <motion.nav
                            key="menu"
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            transition={{ type: "spring", stiffness: 70, damping: 15 }}
                            className="fixed top-0 left-0 h-full w-64 bg-[#050ea3]/90 backdrop-blur-lg shadow-xl flex flex-col items-start justify-start px-6 py-10 gap-8 z-[9500]"
                        >
                            {/* 🔹 Imagen o logo arriba */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="w-full flex justify-center"
                            >
                                <img
                                    src="/logo_min-04.png" // 👉 reemplaza con tu logo o imagen
                                    alt="Logo Colombia Latin Music"
                                    className="w-42 pt-8 h-auto rounded-xl hover:scale-105 transition-transform duration-300"
                                />
                            </motion.div>

                            {/* 🔹 Enlaces del menú */}
                            <div className="flex flex-col gap-6 mt-4">
                                {[
                                    { name: "Inicio", href: "/", icon: <Home size={20} /> },
                                    { name: "Noticias", href: "/Noticias", icon: <Newspaper size={20} /> },
                                ].map((item, i) => (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        onClick={closeMenu}
                                        custom={i}
                                        variants={linkVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                        className="flex items-center gap-3 text-lg hover:translate-x-1 transition-transform duration-200 text-white"
                                    >
                                        {item.icon}
                                        <span>{item.name}</span>
                                    </motion.a>
                                ))}
                            </div>

                            {/* 🔹 Enlaces Redes */}
                            <div className="flex flex-col gap-4 mt-8">
                                {[
                                    { name: "Facebook", href: "https://www.facebook.com/share/1XqZEFQFuM/?mibextid=wwXIf", target:"_blank" ,  icon: <Facebook size={20} /> },
                                    { name: "Instagram", href: "https://www.instagram.com/colombialatinmusic?igsh=MWc1aXZrOWxnazY3Zw==", target:"_blank" , icon: <Instagram size={20} /> },
                                ].map((item, i) => (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        onClick={closeMenu}
                                        custom={i}
                                        variants={linkVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                        className="flex items-center gap-3 text-lg hover:translate-x-1 transition-transform duration-200 text-white"
                                    >
                                        {item.icon}
                                        <span>{item.name}</span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.nav>

                    </>
                )}
            </AnimatePresence>
        </>
    );
}
