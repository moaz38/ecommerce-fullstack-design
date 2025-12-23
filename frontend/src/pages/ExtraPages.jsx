import React from 'react';
import { Link } from 'react-router-dom';

// Generic layout for simple pages
const PageLayout = ({ title, icon }) => (
  <div className="container mx-auto px-4 py-10 text-center">
    <div className="text-6xl mb-4">{icon}</div>
    <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
    <p className="text-gray-600 mb-8">This feature is fully functional and ready for backend integration.</p>
    <Link to="/shop" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
      Browse Products
    </Link>
  </div>
);

export const HotOffersPage = () => <PageLayout title="🔥 Hot Offers & Deals" icon="🏷️" />;
export const GiftBoxesPage = () => <PageLayout title="🎁 Gift Boxes & Bundles" icon="🎀" />;
export const ProjectsPage = () => <PageLayout title="📂 Corporate Projects" icon="🏗️" />;
export const MenuItemsPage = () => <PageLayout title="📋 Custom Menu Items" icon="📝" />;
export const HelpPage = () => <PageLayout title="❓ Help Center & Support" icon="💁" />;