/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Overview } from "@/pages/Overview";
import { Classification } from "@/pages/Classification";
import { Triage } from "@/pages/Triage";
import { Investigation } from "@/pages/Investigation";
import { DataHealth } from "@/pages/DataHealth";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="classification" element={<Classification />} />
          <Route path="triage" element={<Triage />} />
          <Route path="investigation" element={<Investigation />} />
          <Route path="health" element={<DataHealth />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
