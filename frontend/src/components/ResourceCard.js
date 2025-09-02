import React from 'react';

const ResourceCard = ({ resource }) => {
  // Configuration for different resource types
  const typeConfig = {
    job: {
      bgColor: 'bg-blue-600',
      hoverBgColor: 'hover:bg-blue-700',
      icon: (
        <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      borderColor: 'border-blue-200'
    },
    tutorial: {
      bgColor: 'bg-green-600',
      hoverBgColor: 'hover:bg-green-700',
      icon: (
        <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      borderColor: 'border-green-200'
    },
    meetup: {
      bgColor: 'bg-purple-600',
      hoverBgColor: 'hover:bg-purple-700',
      icon: (
        <svg className="w-5 h-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      borderColor: 'border-purple-200'
    }
  };

  const config = typeConfig[resource.type] || {
    bgColor: 'bg-gray-600',
    hoverBgColor: 'hover:bg-gray-700',
    icon: null,
    borderColor: 'border-gray-200'
  };

  return (
    <li className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all transform hover:-translate-y-1 border-t-4 border-b border-l border-r border-gray-100">
      <div className={`border-t-4 ${config.borderColor} -mt-0.5 rounded-t-lg`}></div>
      <div className="p-6">
        <div className="flex items-center mb-3">
          <div className={`${config.bgColor} rounded-full p-2 mr-3 text-white`}>
            {config.icon}
          </div>
          <span className="text-xs uppercase tracking-wider font-bold text-gray-500">
            {resource.type}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold mb-2 text-gray-800">
          {resource.title}
        </h3>
        
        <div className="mt-4">
          <a
            href={resource.url}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-white ${config.bgColor} ${config.hoverBgColor} transition-colors`}
          >
            Visit Resource
            <svg className="ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </li>
  );
};

export default ResourceCard;
