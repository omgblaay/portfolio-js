import Home from './pages/Home.jsx'
import LoadoutizeCase from './pages/LoadoutizeCase.jsx'
import PageMotion from './components/PageMotion.jsx'
import { isCaseStudyPath } from './lib/paths.js'

export default function App() {
  const caseStudy = isCaseStudyPath(location.pathname);
  const page = caseStudy ? (
    <LoadoutizeCase />
  ) : (
    <Home />
  );
  return (
    <>
      {page}
      <PageMotion caseStudy={caseStudy} />
      <div className="bottom-progressive-blur" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </>
  );
}
