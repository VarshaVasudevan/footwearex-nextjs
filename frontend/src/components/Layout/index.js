import { Container } from 'react-bootstrap';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Head from 'next/head';

export default function Layout({ children, title = 'FootwearEx - Premium Footwear Store' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Shop the best footwear at FootwearEx. Premium quality shoes, sneakers, boots, sandals and more." />
        <meta name="keywords" content="footwear, shoes, sneakers, boots, sandals, online shopping" />
        <meta name="author" content="FootwearEx" />
        <meta property="og:title" content="FootwearEx - Premium Footwear Store" />
        <meta property="og:description" content="Shop the best footwear online" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 300px)' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
