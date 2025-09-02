import React from 'react';

const Banner = () => {
  const bannerStyle = {
    backgroundColor: 'rgba(255, 204, 0, 0.2)',
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderLeftColor: '#ffcc00',
    padding: '1rem',
    marginBottom: '1.5rem'
  };
  
  const flexContainerStyle = {
    display: 'flex',
  };
  
  const iconContainerStyle = {
    flexShrink: 0,
  };
  
  const iconStyle = {
    height: '1.25rem',
    width: '1.25rem',
    color: '#ffcc00'
  };
  
  const contentStyle = {
    marginLeft: '0.75rem',
  };
  
  const titleStyle = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#006600'
  };
  
  const textContainerStyle = {
    marginTop: '0.5rem',
    fontSize: '0.875rem',
    color: '#374151'
  };

  return (
    <div style={bannerStyle}>
      <div style={flexContainerStyle}>
        <div style={iconContainerStyle}>
          <svg style={iconStyle} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
        <div style={contentStyle}>
          <h3 style={titleStyle}>
            Welcome to Uganda Tech Resources!
          </h3>
          <div style={textContainerStyle}>
            <p>
              Discover job opportunities, tutorials, and tech events happening across Uganda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
