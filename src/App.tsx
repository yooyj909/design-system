import { HashRouter, Route, Routes } from 'react-router-dom';
import { Sidebar } from './docs/components/Sidebar';
import { Home } from './docs/pages/Home';
import { Tokens } from './docs/pages/Tokens';
import { ButtonPage } from './docs/pages/ButtonPage';
import { InputPage } from './docs/pages/InputPage';
import { BadgePage } from './docs/pages/BadgePage';
import { CardPage } from './docs/pages/CardPage';
import { StackPage } from './docs/pages/StackPage';
import { GridPage } from './docs/pages/GridPage';
import { ContainerPage } from './docs/pages/ContainerPage';
import { ModalPage } from './docs/pages/ModalPage';
import { DropdownPage } from './docs/pages/DropdownPage';
import { TablePage } from './docs/pages/TablePage';
import { ToastPage } from './docs/pages/ToastPage';
import { ToastProvider } from './components/Toast';
import styles from './App.module.css';

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <div className={styles.layout}>
          <Sidebar />
          <main className={styles.main}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tokens" element={<Tokens />} />
              <Route path="/components/button" element={<ButtonPage />} />
              <Route path="/components/input" element={<InputPage />} />
              <Route path="/components/badge" element={<BadgePage />} />
              <Route path="/components/card" element={<CardPage />} />
              <Route path="/components/stack" element={<StackPage />} />
              <Route path="/components/grid" element={<GridPage />} />
              <Route path="/components/container" element={<ContainerPage />} />
              <Route path="/components/modal" element={<ModalPage />} />
              <Route path="/components/dropdown" element={<DropdownPage />} />
              <Route path="/components/table" element={<TablePage />} />
              <Route path="/components/toast" element={<ToastPage />} />
            </Routes>
          </main>
        </div>
      </ToastProvider>
    </HashRouter>
  );
}
