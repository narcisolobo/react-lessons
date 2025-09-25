import Compliments from './components/Compliments';
import Hero from './components/Hero';
import MessageForm from './components/MessageForm';
import ToastContainer from './components/ToastContainer';
import ToastsProvider from './contexts/ToastsProvider';

function App() {
  return (
    <ToastsProvider>
      <div className="container py-3 text-center">
        <Hero />
        <MessageForm />
        <Compliments />
      </div>
      <div className="position-absolute top-0 end-0 p-2">
        <ToastContainer />
      </div>
    </ToastsProvider>
  );
}

export default App;
