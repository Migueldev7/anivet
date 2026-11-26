/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/servicos.php", destination: "/clinica", permanent: true },
      { source: "/equipa.php", destination: "/clinica", permanent: true },
      { source: "/galeria.php", destination: "/clinica", permanent: true },
      { source: "/contactos.php", destination: "/contactos", permanent: true },
      { source: "/conselhos.php", destination: "/conselhos", permanent: true },
      { source: "/noticias.php", destination: "/conselhos", permanent: true },
      { source: "/termos.php", destination: "/termos", permanent: true },
      { source: "/mapa-site.php", destination: "/", permanent: true },
      { source: "/adopcao.php", destination: "/", permanent: true },
    ];
  },
};

module.exports = nextConfig;
