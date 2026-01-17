import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function BlogPosts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const observerRef = useRef(null);

  const defaultImage = "/noticia de actualidad-05.png";

  // 🔹 Cargar posts por página
  const fetchPosts = async (pageNum = 1) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://colombialatinmusic.com/wp-json/wp/v2/posts?_embed&per_page=9&page=${pageNum}`
      );

      if (!res.ok) throw new Error("Error al cargar los posts");

      const data = await res.json();
      setPosts((prev) => [...prev, ...data]);
      if (data.length < 9) setHasMore(false);
    } catch (err) {
      console.error(err);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Primera carga
  useEffect(() => {
    fetchPosts(page);
  }, [page]);

  // 🔹 Scroll infinito (Intersection Observer)
  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "200px" }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [hasMore, loading]);

  // 🔹 Animaciones
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  // 🔹 Skeleton loader (efecto fantasma)
  const SkeletonCard = () => (
    <div className="animate-pulse bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="h-56 bg-gray-300"></div>
      <div className="p-5 space-y-3">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
  );

  return (
    <section
      className="px-6 py-10 bg-gray-50 min-h-screen overflow-y-auto h-full"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {/* 🔹 Pantalla de carga inicial */}
      {posts.length === 0 && loading && (
        <div className="flex flex-col justify-center items-center min-h-[60vh]">
          <motion.div
            className="text-xl font-semibold text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          >
            Cargando noticias...
          </motion.div>
        </div>
      )}

      {/* 🔹 Grid de posts */}
      <AnimatePresence>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {posts.map((post, i) => {
            const featured =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || defaultImage;
            const alt =
              post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
              post.title.rendered;

            return (
              <motion.a
                key={post.id}
                href={`/blog/${post.slug}`}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="block rounded-2xl overflow-hidden shadow-md hover:shadow-xl bg-white transition-all duration-300"
              >
                <motion.img
                  src={featured}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="p-5">
                  <h2
                    className="text-lg font-semibold text-gray-800 hover:text-blue-600 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                  />
                </div>
              </motion.a>
            );
          })}

          {/* 🔹 Skeletons mientras carga más */}
          {loading &&
            Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </AnimatePresence>

      {/* 🔹 Detector de scroll (invisible) */}
      <div ref={observerRef} className="h-10"></div>

      {/* 🔹 Sin más resultados */}
      {!hasMore && !loading && posts.length > 0 && (
        <p className="text-center mt-10 text-gray-500">No hay más publicaciones.</p>
      )}
    </section>
  );
}
