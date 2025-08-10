import React from 'react';
import './App.css'; 
import Header from './components/Header';
import SocialSidebar from './components/SocialSidebar';
import MainContent from './components/MainContent';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer'; // 1. Import Footer

function App() {
  return (
    <div className="app">
      <Header />
      <div className="container">
        <SocialSidebar />
        <main>
          <MainContent />
          <ProductGrid />
        </main>
      </div>
      <Footer /> {/* 2. Thêm Footer vào đây */}
    </div>
  );
}

export default App;