import Home from './Pages/Home';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
function App() {
  return (
    <main className="h-screen flex flex-row gap-8" style={{ backgroundColor: '#FFFBEB' }}>
      <Home />
      <ToastContainer position="bottom-center"  />
    </main>
  );
}

export default App;
