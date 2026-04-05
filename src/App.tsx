import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NoticeBoard } from './components/NoticeBoard';
import { About } from './components/About';
import { Courses } from './components/Courses';
import { Faculty } from './components/Faculty';
import { Admissions } from './components/Admissions';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/10 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <NoticeBoard />
        <About />
        <Courses />
        <Faculty />
        <Admissions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
