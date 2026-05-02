import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Blog from '@/pages/Blog';
// import Home from '@/pages/Home';
import ArticleDetail from '@/pages/ArticleDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/:lang?" element={<Layout />}>
        <Route index element={<Blog />} />
        <Route path="blogs" element={<Blog />} />
        <Route path="blogs/article/:id" element={<ArticleDetail />} />
      </Route>
    </Routes>
  );
}
