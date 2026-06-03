import '../src/index.css';
import Layout from '../src/components/Layout';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import GoogleAnalytics from '../src/components/GoogleAnalytics';

// Triggering build to bake in NEXT_PUBLIC_GA_MEASUREMENT_ID

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // Scroll to top on route change
  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo(0, 0);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <Layout>
      <GoogleAnalytics />
      <Component {...pageProps} />
    </Layout>
  );
}

export default MyApp;
