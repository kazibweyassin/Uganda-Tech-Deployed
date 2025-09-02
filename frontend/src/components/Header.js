import React, { useState } from 'react';
import ResourceSubmissionModal from './ResourceSubmissionModal';

const Header = ({ refreshResources }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    // Optionally refresh resources when modal is closed
    // This ensures the list is up to date if a new resource was added
  };

  return (
    <header style={{backgroundColor: '#006600'}} className="text-white shadow-lg">
      <div className="container mx-auto py-6 px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <svg 
                className="w-8 h-8 mr-2" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Uganda Tech Resources
            </h1>
            <p style={{color: '#ffcc00'}} className="text-sm mt-2">Find the best tech opportunities in Uganda</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <button 
              onClick={openModal}
              style={{backgroundColor: '#ffcc00', color: '#006600'}}
              className="px-4 py-2 rounded-md font-medium hover:bg-yellow-400 transition-colors"
            >
              Submit Resource
            </button>
            <button className="px-4 py-2 bg-transparent border border-white text-white rounded-md font-medium hover:bg-white hover:text-green-700 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>
      
      <ResourceSubmissionModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        onSuccess={() => {
          closeModal();
          refreshResources();
        }}
      />
    </header>
  );
};

export default Header;
