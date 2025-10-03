import React from 'react';

const CowCard = ({ cow, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#4CAF50';
      case 'Sold': return '#FF9800';
      case 'Deceased': return '#f44336';
      case 'Transferred': return '#2196F3';
      default: return '#666';
    }
  };

  return (
    <div className="cow-card">
      {cow.image && (
        <img 
          src={cow.image} 
          alt={cow.name} 
          className="cow-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200/4CAF50/white?text=🐄';
          }}
        />
      )}
      
      <div className="cow-name">
        {cow.name}
        <span className="breed-tag">{cow.breed}</span>
      </div>
      
      <div className="cow-details">
        <div className="cow-detail">
          <strong>Added:</strong> {formatDate(cow.dateAdded)}
        </div>
        
        {cow.weight && (
          <div className="cow-detail">
            <strong>Weight:</strong> {cow.weight} kg
          </div>
        )}
        
        <div className="cow-detail">
          <strong>Status:</strong> 
          <span style={{color: getStatusColor(cow.status), fontWeight: 'bold', marginLeft: '8px'}}>
            {cow.status}
          </span>
        </div>
        
        {cow.notes && (
          <div className="cow-detail">
            <strong>Notes:</strong> {cow.notes}
          </div>
        )}
      </div>
      
      <div className="cow-actions">
        <button
          className="btn btn-success"
          onClick={() => onEdit(cow)}
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(cow.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CowCard;