import React, { useContext } from 'react'
import { myContext } from './Context';

function Displayproducts() {
  const { product } = useContext(myContext);

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '22px',
    padding: '35px',
    background: '#0d0d0d',
    minHeight: '100vh',
  };

  const cardStyle = {
    background: 'rgba(255,255,255,0.06)',
    backdropFilter: 'blur(8px)',
    borderRadius: '14px',
    padding: '15px',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 0 12px rgba(0,255,170,0.1)',
    transition: 'all 0.3s ease',
  };

  const imageStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
  };

  const titleStyle = {
    fontSize: '1.1rem',
    marginBottom: '5px',
    color: '#7ce8ff',
    fontWeight: '600',
    letterSpacing: '0.5px',
  };

  const categoryStyle = {
    fontSize: '0.8rem',
    color: '#aaa',
    marginBottom: '8px',
  };

  const priceStyle = {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#6aff9a',
    marginBottom: '5px',
  };

  const qtyStyle = {
    fontSize: '0.8rem',
    color: '#ccc',
  };

  return (
    <div style={containerStyle}>
      {product.map((hh) => (
        <div
          key={hh.id}
          style={{ ...cardStyle, cursor: 'pointer' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.03)';
            e.currentTarget.style.boxShadow = '0 0 18px rgba(0,255,170,0.35)';
            e.currentTarget.style.border = '1px solid rgba(0,255,170,0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,170,0.1)';
            e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)';
          }}
        >
          <img src={hh.image} alt={hh.productname} style={imageStyle} />
          <h3 style={titleStyle}>{hh.productname}</h3>
          <p style={categoryStyle}>{hh.category}</p>
          <p style={priceStyle}>{hh.price}</p>
          <p style={qtyStyle}>Stock: {hh.quantity}</p>
        </div>
      ))}
    </div>
  );
}

export default Displayproducts;
