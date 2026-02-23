import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Bubbles from './Bubbles';

export default function PublicLayout() {
  return (
    <>
      <Bubbles />
      <div className="public-wrapper">
        <Navbar />
        <main className="public-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
