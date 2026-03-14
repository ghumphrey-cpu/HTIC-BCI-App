import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Connect } from './pages/Connect';
import { Calibration } from './pages/Calibration';
import { FocusSession } from './pages/FocusSession';
import { Monitor } from './pages/Monitor';
import { Experiment } from './pages/Experiment';
import { Sessions } from './pages/Sessions';
import { Export } from './pages/Export';
import { Settings } from './pages/Settings';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/calibration" element={<Calibration />} />
          <Route path="/focus" element={<FocusSession />} />
          <Route path="/monitor" element={<Monitor />} />
          <Route path="/experiment" element={<Experiment />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/export" element={<Export />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
