import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function NewsSlider() {
  const [posts, setPosts] = useState([]);
  const defaultImage = "/noticia de actualidad-05.png";

  useEffect(() => {
    fetch("https://tudominio.com/wp_backend/wp-json/wp/v2/posts?_embed&per_page=10")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Error al cargar las noticias:", err));
  }, []);

  return (
    <section className="relative w-full py-12 bg-gray-50">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
        📰 Últimas Noticias
      </h2>

      {posts.length === 0 ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <motion.div
            className="text-lg text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          >
            Cargando noticias...
          </motion.div>
        </div>
      ) : (
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="max-w-7xl mx-auto px-6"
        >
          {posts.map((post, i) => {
            const featured =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || defaultImage;
            const alt =
              post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
              post.title.rendered;
            const excerpt = post.excerpt?.rendered
              ?.replace(/<[^>]+>/g, "")
              ?.slice(0, 100) + "...";

            return (
              <SwiperSlide key={post.id}>
                <motion.a
                  href={`/blog/${post.slug}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <motion.img
                    src={featured}
                    alt={alt}
                    className="w-full h-56 object-cover"
                    loading="lazy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="p-5">
                    <h3
                      className="text-lg font-semibold text-gray-800 hover:text-blue-600 mb-2 line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {excerpt}
                    </p>
                  </div>
                </motion.a>
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}
    </section>
  );
}
