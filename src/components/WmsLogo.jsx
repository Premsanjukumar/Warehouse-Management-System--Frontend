import React from 'react';
import logo from '../assets/logos/wms-logo.png';

const WmsLogo = ({ className = '', size = 40 }) => {
  return (
    <img 
      src={logo}
      alt="WMS Logo"
      width={size}
      height={size}
      className={`object-contain rounded-lg ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

export default WmsLogo;
