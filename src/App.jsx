import "./App.css";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import BlogPost from "./components/BlogPost";
import Notes from "./pages/Notes";
import Note from "./components/Note";
import Now from "./pages/Now";
import Portfolio from "./pages/Portfolio";
import Resume from "./pages/Resume";
import Animations from "./pages/Animations";
import Animation from "./pages/Animation";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <Routes>
      {/* animations play full screen, outside the site layout */}
      <Route path="/animations/:slug" element={<Animation />} />
      <Route path="*" element={<SiteLayout />} />
    </Routes>
  );
}

function SiteLayout() {
  return (
    <>
    <div className="app-container">
      <Header />
      <main className="content">
        <Routes>
          <Route exact path="/" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/tags/:tag" element={<Notes />} />
          <Route path="/notes/:slug" element={<Note />} />
          <Route path="/now" element={<Now />} />
          <Route path="/animations" element={<Animations />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
    </>
  );
}

export default App;
