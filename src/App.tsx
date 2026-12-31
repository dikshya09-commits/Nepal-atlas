import { Route, Routes, useLocation } from 'react-router-dom';
import { UIProvider, ModalHost } from '@/components/providers/UIProvider';
import { TripProvider } from '@/components/providers/TripProvider';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import SearchOverlay from '@/components/layout/SearchOverlay';
import TripDrawer from '@/components/layout/TripDrawer';
import Intro from '@/components/layout/Intro';
import Motion from '@/components/layout/Motion';
import PageShell from '@/components/layout/PageShell';
import Home from '@/pages/Home';
import Explore from '@/pages/Explore';
import Destinations from '@/pages/Destinations';
import Destination from '@/pages/Destination';
import Places from '@/pages/Places';
import Place from '@/pages/Place';
import Food from '@/pages/Food';
import Dish from '@/pages/Dish';
import Restaurants from '@/pages/Restaurants';
import Hotels from '@/pages/Hotels';
import Hotel from '@/pages/Hotel';
import Experiences from '@/pages/Experiences';
import Guides from '@/pages/Guides';
import Guide from '@/pages/Guide';
import Planner from '@/pages/Planner';
import AboutNepal from '@/pages/AboutNepal';
import About from '@/pages/About';
import Credits from '@/pages/Credits';
import NotFound from '@/pages/NotFound';

export default function App() {
  const { pathname } = useLocation();
  return (
    <UIProvider>
      <TripProvider>
        <Intro />
        <Nav />
        <SearchOverlay />
        <TripDrawer />
        <main id="main" tabIndex={-1}>
          <PageShell key={pathname}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:slug" element={<Destination />} />
              <Route path="/places" element={<Places />} />
              <Route path="/places/:slug" element={<Place />} />
              <Route path="/food" element={<Food />} />
              <Route path="/food/:slug" element={<Dish />} />
              <Route path="/restaurants" element={<Restaurants />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/hotels/:id" element={<Hotel />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/guides" element={<Guides />} />
              <Route path="/guides/:slug" element={<Guide />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/about-nepal" element={<AboutNepal />} />
              <Route path="/about" element={<About />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageShell>
        </main>
        <Footer />
        <ModalHost />
        <div className="cur" id="cur" /><div className="cur-r" id="curR" />
        <Motion />
      </TripProvider>
    </UIProvider>
  );
}
