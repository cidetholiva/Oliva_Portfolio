import { useState, useEffect, lazy, Suspense } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';


/* LAZY-LOADED PAGES */

const HomePage = lazy(() =>
  import('./pages/HomePage').then(m => ({
    default: m.HomePage,
  }))
);

const UIUXPage = lazy(() =>
  import('./pages/UIUXPage').then(m => ({
    default: m.UIUXPage,
  }))
);

const ImmersiveWorksPage = lazy(() =>
  import('./pages/ImmersiveWorksPage').then(m => ({
    default: m.ImmersiveWorksPage,
  }))
);

const GraphicDesignPage = lazy(() =>
  import('./pages/GraphicDesignPage').then(m => ({
    default: m.GraphicDesignPage,
  }))
);

const CreativeCodingPage = lazy(() =>
  import('./pages/CreativeCodingPage').then(m => ({
    default: m.CreativeCodingPage,
  }))
);

const P5jsPage = lazy(() =>
  import('./pages/P5jsPage').then(m => ({
    default: m.P5jsPage,
  }))
);

const AnimationPage = lazy(() =>
  import('./pages/AnimationPage').then(m => ({
    default: m.AnimationPage,
  }))
);

const WhatWasThatPage = lazy(() =>
  import('./pages/WhatWasThatPage').then(m => ({
    default: m.WhatWasThatPage,
  }))
);

const VisualArtPage = lazy(() =>
  import('./pages/VisualArtPage').then(m => ({
    default: m.VisualArtPage,
  }))
);


/* PRODUCT & UX/UI PROJECTS */

const ProjectMajorDecisions = lazy(() =>
  import('./pages/ProjectMajorDecisions').then(m => ({
    default: m.ProjectMajorDecisions,
  }))
);

const ProjectClarity = lazy(() =>
  import('./pages/ProjectClarity').then(m => ({
    default: m.ProjectClarity,
  }))
);

const ProjectTechtopia = lazy(() =>
  import('./pages/ProjectTechtopia').then(m => ({
    default: m.ProjectTechtopia,
  }))
);

const ProjectConvers8 = lazy(() =>
  import('./pages/ProjectConvers8').then(m => ({
    default: m.ProjectConvers8,
  }))
);

const ProjectTrustFund = lazy(() =>
  import('./pages/ProjectTrustFund').then(m => ({
    default: m.ProjectTrustFund,
  }))
);

const ProjectTouchdownTravels = lazy(() =>
  import('./pages/ProjectTouchdownTravels').then(m => ({
    default: m.ProjectTouchdownTravels,
  }))
);

const ProjectiConsultancy = lazy(() =>
  import('./pages/ProjectiConsultancy').then(m => ({
    default: m.ProjectiConsultancy,
  }))
);


/* IMMERSIVE MEDIA PROJECTS */

const ProjectVRMeditation = lazy(() =>
  import('./pages/ProjectVRMeditation').then(m => ({
    default: m.ProjectVRMeditation,
  }))
);

const ProjectARCityExplorer = lazy(() =>
  import('./pages/ProjectARCityExplorer').then(m => ({
    default: m.ProjectARCityExplorer,
  }))
);

const ProjectDreamscape = lazy(() =>
  import('./pages/ProjectDreamscape').then(m => ({
    default: m.ProjectDreamscape,
  }))
);

const ProjectLightMotion = lazy(() =>
  import('./pages/ProjectLightMotion').then(m => ({
    default: m.ProjectLightMotion,
  }))
);

const ProjectSnapLens = lazy(() =>
  import('./pages/ProjectSnapLens').then(m => ({
    default: m.ProjectSnapLens,
  }))
);


/* GRAPHIC DESIGN PROJECTS */

const ProjectStampStudentUnion = lazy(() =>
  import('./pages/ProjectStampStudentUnion').then(m => ({
    default: m.ProjectStampStudentUnion,
  }))
);

const ProjectServpro = lazy(() =>
  import('./pages/ProjectServpro').then(m => ({
    default: m.ProjectServpro,
  }))
);

const TerpZonePage = lazy(() =>
  import('./pages/TerpZonePage').then(m => ({
    default: m.TerpZonePage,
  }))
);

const StudioAPage = lazy(() =>
  import('./pages/StudioAPage').then(m => ({
    default: m.StudioAPage,
  }))
);

const MICAPage = lazy(() =>
  import('./pages/MICAPage').then(m => ({
    default: m.MICAPage,
  }))
);

const HopeCenterPage = lazy(() =>
  import('./pages/HopeCenterPage').then(m => ({
    default: m.HopeCenterPage,
  }))
);

const PrincipleGalleryPage = lazy(() =>
  import('./pages/PrincipleGalleryPage').then(m => ({
    default: m.PrincipleGalleryPage,
  }))
);

const ColorStackPage = lazy(() =>
  import('./pages/ColorStackPage').then(m => ({
    default: m.ColorStackPage,
  }))
);

const JBPacPage = lazy(() =>
  import('./pages/JBPacPage')
);

const WaverlyStreetGalleryPage = lazy(() =>
  import('./pages/WaverlyStreetGalleryPage')
);

const NewOrleansDrawingGroupPage = lazy(() =>
  import('./pages/NewOrleansDrawingGroupPage')
);

const RisuConPage = lazy(() =>
  import('./pages/RisuConPage')
);

const DJKobraPage = lazy(() =>
  import('./pages/DJKobraPage')
);

const AstroTVNaniFCPage = lazy(() =>
  import('./pages/AstroTVNaniFCPage')
);

const ProjectClassCoursework = lazy(() =>
  import('./pages/ProjectClassCoursework').then(m => ({
    default: m.ProjectClassCoursework,
  }))
);


/* DATA ANALYTICS */

const DataAnalyticsPage = lazy(() =>
  import('./pages/DataAnalyticsPage').then(m => ({
    default: m.DataAnalyticsPage,
  }))
);

const BeatsDataPage = lazy(() =>
  import('./pages/BeatsDataPage').then(m => ({
    default: m.BeatsDataPage,
  }))
);

const AcademicDataPage = lazy(() =>
  import('./pages/AcademicDataPage').then(m => ({
    default: m.AcademicDataPage,
  }))
);

const ComingSoonPage = lazy(() =>
  import('./pages/ComingSoonPage').then(m => ({
    default: m.ComingSoonPage,
  }))
);


/* LEGACY GRAPHIC DESIGN ROUTES */

function GraphicDesignRoute() {

  const { search, hash } = useLocation();

  const client = new URLSearchParams(search).get('client');

  if (client === 'studio-a') {
    return <Navigate to={`/project/studio-a${hash}`} replace />;
  }

  if (client === 'mica') {
    return <Navigate to={`/project/mica${hash}`} replace />;
  }

  if (client === 'colorstack') {
    return <Navigate to={`/project/colorstack${hash}`} replace />;
  }

  if (client === 'jb-pac') {
    return <Navigate to={`/project/jb-pac${hash}`} replace />;
  }

  if (client === 'waverly-street-gallery') {
    return <Navigate to={`/project/waverly-street-gallery${hash}`} replace />;
  }

  if (client === 'new-orleans-drawing-group') {
    return <Navigate to={`/project/new-orleans-drawing-group${hash}`} replace />;
  }

  if (client === 'risucon') {
    return <Navigate to={`/project/risucon${hash}`} replace />;
  }

  if (client === 'dj-kobra') {
    return <Navigate to={`/project/dj-kobra${hash}`} replace />;
  }

  if (client === 'astro-tv-nani-fc') {
    return <Navigate to={`/project/astro-tv-nani-fc${hash}`} replace />;
  }

  if (client === 'hope-center') {
    return <Navigate to={`/project/hope-center${hash}`} replace />;
  }

  if (
    client === 'principal-gallery' ||
    client === 'principle-gallery'
  ) {
    return <Navigate to={`/project/principle-gallery${hash}`} replace />;
  }

  return <GraphicDesignPage />;

}


/* LOADING STATE */

function PageLoading() {

  return (

    <div
      role="status"
      className="min-h-screen flex items-center justify-center px-6 pt-24 text-sm text-gray-600 dark:text-gray-300"
    >

      Loading…

    </div>

  );
}


/* MAIN APPLICATION */

export default function App() {

  const [isDarkMode, setIsDarkMode] = useState(false);

  const [showResume, setShowResume] = useState(false);


  /* Dark Mode */

  useEffect(() => {

    document.documentElement.classList.toggle(
      'dark',
      isDarkMode
    );

  }, [isDarkMode]);


  /* Favicon */

  useEffect(() => {

    const link =
      document.querySelector<HTMLLinkElement>(
        "link[rel*='icon']"
      ) || document.createElement('link');

    link.type = 'image/png';

    link.rel = 'icon';

    link.href =
      'https://cdn.myportfolio.com/9ad4e767-db52-4662-a159-aed2a549175d/4dff9ba9-a3b0-43ef-bcbc-f7f69b1f4689_rw_600.png?h=e4d22af8087380707c99d04af40d2947';

    document.head.appendChild(link);

  }, []);


  const toggleDarkMode = () => {

    setIsDarkMode(previous => !previous);

  };


  const handleShowResume = () => {

    setShowResume(true);

  };


  return (

    <BrowserRouter>

      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors duration-300">


        {/* Optimized Static Background */}

        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none"
          style={{
            background: [
              'radial-gradient(ellipse 320px 320px at 15% 20%, rgba(251, 113, 133, 0.16), transparent 100%)',
              'radial-gradient(ellipse 420px 420px at 85% 75%, rgba(253, 186, 116, 0.14), transparent 100%)',
              'radial-gradient(ellipse 250px 250px at 40% 55%, rgba(244, 114, 182, 0.10), transparent 100%)',
            ].join(', '),
          }}
        />


        {/* Main Content */}

        <div className="relative z-10">

          <Header
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
            onShowResume={handleShowResume}
          />


          <Suspense fallback={<PageLoading />}>

            <Routes>


              {/* Homepage */}

              <Route
                path="/"
                element={
                  <HomePage
                    showResume={showResume}
                    setShowResume={setShowResume}
                  />
                }
              />


              {/* Categories */}

              <Route
                path="/ui-ux"
                element={<UIUXPage />}
              />

              <Route
                path="/immersive-works"
                element={<ImmersiveWorksPage />}
              />

              <Route
                path="/graphic-design"
                element={<GraphicDesignRoute />}
              />


              {/* Animation & Art */}

              <Route
                path="/creative-coding"
                element={<CreativeCodingPage />}
              />

              <Route
                path="/creative-coding/p5js"
                element={<P5jsPage />}
              />

              <Route
                path="/creative-coding/animation"
                element={<AnimationPage />}
              />

              <Route
                path="/creative-coding/what-was-that"
                element={<WhatWasThatPage />}
              />

              <Route
                path="/creative-coding/visual-art"
                element={<VisualArtPage />}
              />


              {/* Product & UX/UI Projects */}

              <Route
                path="/project/majordecisions"
                element={<ProjectMajorDecisions />}
              />

              <Route
                path="/project/clarity"
                element={<ProjectClarity />}
              />

              <Route
                path="/project/techtopia"
                element={<ProjectTechtopia />}
              />

              <Route
                path="/project/convers8"
                element={<ProjectConvers8 />}
              />

              <Route
                path="/project/trustfund"
                element={<ProjectTrustFund />}
              />

              <Route
                path="/project/touchdowntravels"
                element={<ProjectTouchdownTravels />}
              />

              <Route
                path="/project/iconsultancy"
                element={<ProjectiConsultancy />}
              />


              {/* Immersive Media Projects */}

              <Route
                path="/project/vrmeditation"
                element={<ProjectVRMeditation />}
              />

              <Route
                path="/project/arcityexplorer"
                element={<ProjectARCityExplorer />}
              />

              <Route
                path="/project/dreamscape"
                element={<ProjectDreamscape />}
              />

              <Route
                path="/project/lightmotion"
                element={<ProjectLightMotion />}
              />

              <Route
                path="/project/snaplens"
                element={<ProjectSnapLens />}
              />


              {/* Graphic Design Projects */}

              <Route
                path="/project/stampstudentunion"
                element={<ProjectStampStudentUnion />}
              />

              <Route
                path="/project/servpro"
                element={<ProjectServpro />}
              />

              <Route
                path="/project/terpzone"
                element={<TerpZonePage />}
              />

              <Route
                path="/project/studio-a"
                element={<StudioAPage />}
              />

              <Route
                path="/project/mica"
                element={<MICAPage />}
              />

              <Route
                path="/project/hope-center"
                element={<HopeCenterPage />}
              />

              <Route
                path="/project/principle-gallery"
                element={<PrincipleGalleryPage />}
              />

              <Route
                path="/project/colorstack"
                element={<ColorStackPage />}
              />

              <Route
                path="/project/jb-pac"
                element={<JBPacPage />}
              />

              <Route
                path="/project/waverly-street-gallery"
                element={<WaverlyStreetGalleryPage />}
              />

              <Route
                path="/project/new-orleans-drawing-group"
                element={<NewOrleansDrawingGroupPage />}
              />

              <Route
                path="/project/risucon"
                element={<RisuConPage />}
              />

              <Route
                path="/project/dj-kobra"
                element={<DJKobraPage />}
              />

              <Route
                path="/project/astro-tv-nani-fc"
                element={<AstroTVNaniFCPage />}
              />

              <Route
                path="/project/class-coursework"
                element={<ProjectClassCoursework />}
              />


              {/* Data Analytics */}

              <Route
                path="/data-analytics"
                element={<DataAnalyticsPage />}
              />

              <Route
                path="/data-analytics/beats"
                element={<BeatsDataPage />}
              />

              <Route
                path="/data-analytics/academic"
                element={<AcademicDataPage />}
              />


              {/* Coming Soon */}

              <Route
                path="/coming-soon"
                element={<ComingSoonPage />}
              />


              {/* Unknown URLs */}

              <Route
                path="*"
                element={<Navigate to="/" replace />}
              />

            </Routes>


            {/* Scroll after the page finishes loading */}

            <ScrollToTop />

          </Suspense>

        </div>

      </div>

    </BrowserRouter>

  );
}