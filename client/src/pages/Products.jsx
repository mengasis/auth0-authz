import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['all', 'living room', 'bedroom', 'dining', 'office'];

  useEffect(() => {
    const mockProducts = [
      { id: 1, name: 'Modern Sofa', price: 899, description: 'Comfortable 3-seater sofa with premium fabric', category: 'living room', image: 'https://via.placeholder.com/400x300', featured: true },
      { id: 2, name: 'Oak Dining Table', price: 1299, description: 'Solid oak dining table seats 6-8 people', category: 'dining', image: 'https://via.placeholder.com/400x300', featured: true },
      { id: 3, name: 'Executive Chair', price: 599, description: 'Ergonomic office chair with lumbar support', category: 'office', image: 'https://via.placeholder.com/400x300', featured: false },
      { id: 4, name: 'King Bed Frame', price: 1099, description: 'Solid wood king size bed frame', category: 'bedroom', image: 'https://via.placeholder.com/400x300', featured: false },
      { id: 5, name: 'Coffee Table', price: 349, description: 'Modern glass top coffee table', category: 'living room', image: 'https://via.placeholder.com/400x300', featured: false },
      { id: 6, name: 'Bookshelf', price: 449, description: '5-tier wooden bookshelf', category: 'office', image: 'https://via.placeholder.com/400x300', featured: false },
      { id: 7, name: 'Dining Chairs Set', price: 599, description: 'Set of 4 upholstered dining chairs', category: 'dining', image: 'https://via.placeholder.com/400x300', featured: false },
      { id: 8, name: 'Nightstand', price: 199, description: 'Bedside table with 2 drawers', category: 'bedroom', image: 'https://via.placeholder.com/400x300', featured: false },
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-6">Browse Products</h1>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSearchParams(e.target.value !== 'all' ? { category: e.target.value } : {});
              }}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
