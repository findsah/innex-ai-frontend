// routes
import Router from './routes';
// theme
import ThemeConfig from './theme';
// hooks
import useAuth from './hooks/useAuth';

// components
// import Settings from './components/settings';
import RtlLayout from './components/RtlLayout';
import ScrollToTop from './components/ScrollToTop';
// import LoadingScreen from './components/LoadingScreen';
import GoogleAnalytics from './components/GoogleAnalytics';
import NotistackProvider from './components/NotistackProvider';
import ThemePrimaryColor from './components/ThemePrimaryColor';
import ThemeLocalization from './components/ThemeLocalization';

// ----------------------------------------------------------------------

const App = () => {
  const { isInitialized } = useAuth();
  console.log({ isInitialized });

  return (
    <ThemeConfig>
      <ThemePrimaryColor>
        <ThemeLocalization>
          <RtlLayout>
            <NotistackProvider>
              <ScrollToTop />
              <GoogleAnalytics />
              <Router />
              {/* {isInitialized ? <Router /> : <LoadingScreen />} */}
            </NotistackProvider>
          </RtlLayout>
        </ThemeLocalization>
      </ThemePrimaryColor>
    </ThemeConfig>
  );
};

export default App;

// fallback: {
//   crypto: require.resolve('crypto-browserify'),
//   stream: require.resolve("stream-browserify"),
//   util: require.resolve("util/")
// },

// "paths": {
//   "crypto": ["node_modules/crypto-browserify"],
//   "stream": ["node_modules/stream-browserify"]
// }
