/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/index.php", destination: "/", statusCode: 301 },
      { source: "/servicos.php", destination: "/clinica", statusCode: 301 },
      { source: "/equipa.php", destination: "/clinica", statusCode: 301 },
      { source: "/galeria.php", destination: "/clinica", statusCode: 301 },
      { source: "/contactos.php", destination: "/contactos", statusCode: 301 },
      { source: "/conselhos.php", destination: "/conselhos", statusCode: 301 },
      { source: "/noticias.php", destination: "/conselhos", statusCode: 301 },
      { source: "/termos.php", destination: "/termos", statusCode: 301 },
      { source: "/mapa-site.php", destination: "/", statusCode: 301 },
      { source: "/adopcao.php", destination: "/", statusCode: 301 },
    ];
  },
};

module.exports = nextConfig;
