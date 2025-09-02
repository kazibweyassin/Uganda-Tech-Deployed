import React from 'react';

const ResourceFilter = ({ filter, setFilter }) => {
  const handleFilterClick = (value) => {
    setFilter(value);
  };

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Browse Resources</h2>
      
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleFilterClick('')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            filter === '' 
              ? 'bg-uganda-green text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          All Resources
        </button>
        
        <button
          onClick={() => handleFilterClick('job')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            filter === 'job' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Jobs
          </span>
        </button>
        
        <button
          onClick={() => handleFilterClick('tutorial')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            filter === 'tutorial' 
              ? 'bg-green-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Tutorials
          </span>
        </button>
        
        <button
          onClick={() => handleFilterClick('meetup')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            filter === 'meetup' 
              ? 'bg-purple-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Meetups
          </span>
        </button>
      </div>
    </div>
  );
};

export default ResourceFilter;
