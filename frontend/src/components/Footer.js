import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#1F2937',
    color: 'white',
    padding: '2rem 0'
  };
  
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  };
  
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(1, 1fr)',
    gap: '2rem'
  };
  
  const titleStyle = {
    fontSize: '1.125rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#ffcc00'
  };
  
  const textStyle = {
    color: '#9CA3AF'
  };
  
  const listStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  };
  
  const linkStyle = {
    color: '#9CA3AF',
    transition: 'color 0.2s'
  };
  
  const dividerStyle = {
    borderTop: '1px solid #374151',
    marginTop: '2rem',
    paddingTop: '1rem',
    textAlign: 'center',
    color: '#9CA3AF'
  };
  
  // Use media query through inline styles with matchMedia
  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  if (isDesktop) {
    gridStyle.gridTemplateColumns = 'repeat(3, 1fr)';
  }

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <div>
            <h3 style={titleStyle}>Uganda Tech Resources</h3>
            <p style={textStyle}>
              Connecting tech professionals with the best opportunities across Uganda. 
              Our mission is to grow the local tech ecosystem.
            </p>
          </div>
          <div>
            <h3 style={titleStyle}>Quick Links</h3>
            <ul style={listStyle}>
              <li><a href="#" style={linkStyle} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>Home</a></li>
              <li><a href="#" style={linkStyle} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>Jobs</a></li>
              <li><a href="#" style={linkStyle} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>Tutorials</a></li>
              <li><a href="#" style={linkStyle} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = '#9CA3AF'}>Meetups</a></li>
            </ul>
          </div>
          <div>
            <h3 style={titleStyle}>Contact</h3>
            <ul style={listStyle}>
              <li style={{display: 'flex', alignItems: 'center', color: '#9CA3AF'}}>
                <svg style={{width: '1.25rem', height: '1.25rem', marginRight: '0.5rem'}} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@ugandatech.org
              </li>
              <li style={{display: 'flex', alignItems: 'center', color: '#9CA3AF'}}>
                <svg style={{width: '1.25rem', height: '1.25rem', marginRight: '0.5rem'}} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +256 700 123456
              </li>
            </ul>
          </div>
        </div>
        <div style={dividerStyle}>
          <p>&copy; {new Date().getFullYear()} Uganda Tech Resources. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
