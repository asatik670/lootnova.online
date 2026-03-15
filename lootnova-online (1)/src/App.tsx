/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminProvider } from './context/AdminContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { InstantSurveys } from './pages/InstantSurveys';
import { GiftCards } from './pages/GiftCards';
import { PartTimeJobs } from './pages/PartTimeJobs';
import { ManualPayments } from './pages/ManualPayments';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <AdminProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="instant-surveys" element={<InstantSurveys />} />
            <Route path="gift-cards" element={<GiftCards />} />
            <Route path="part-time-jobs" element={<PartTimeJobs />} />
            <Route path="manual-payments" element={<ManualPayments />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </Router>
    </AdminProvider>
  );
}
