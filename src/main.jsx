import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './lib/progress.jsx';
import { Layout } from './components/Layout.jsx';
import { Dashboard } from './pages/Home.jsx';
import { LessonList, LessonPage } from './pages/Lessons.jsx';
import { AssignmentHome, TaskPage } from './pages/Assignment.jsx';
import { PracticeHub, Practice, Flashcards, Simulators, MockExam } from './pages/Practice.jsx';
import { YouTubeGuide, Glossary, MyProgress } from './pages/Reference.jsx';
import './styles.css';

// HashRouter keeps every route inside index.html (#/lesson/...), so GitHub Pages
// never returns a 404 on refresh or deep links – no server configuration needed.
function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/start" element={<Navigate to="/" replace />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/learn/:levelKey" element={<LessonList />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/assignment" element={<AssignmentHome />} />
            <Route path="/assignment/:taskId" element={<TaskPage />} />
            <Route path="/practice" element={<PracticeHub />} />
            <Route path="/quiz" element={<Practice />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/simulators" element={<Simulators />} />
            <Route path="/exam" element={<MockExam />} />
            <Route path="/youtube" element={<YouTubeGuide />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/progress" element={<MyProgress />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ProgressProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
