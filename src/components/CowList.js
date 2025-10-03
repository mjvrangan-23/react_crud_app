import React, { useState } from 'react';
import CowCard from './CowCard';

const CowList = ({ cows, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCows = cows.filter(cow =>
    cow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cow.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cow.notes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCows = cows.filter(cow => cow.status === 'Active').length;

  if (cows.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Cows in Herd</h3>
        <p>Add your first cow using the form on the left!</p>
      </div>
    );
  }

  return (
    <div className="cow-list-container">
      <h2>Herd Management</h2>
      
      <div className="stats">
        <div className="stat-card">
          <div className="stat-number">{cows.length}</div>
          <div className="stat-label">Total Cows</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{activeCows}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {[...new Set(cows.map(cow => cow.breed))].length}
          </div>
          <div className="stat-label">Breeds</div>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search cows by name, breed, or notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredCows.length === 0 ? (
        <div className="empty-state">
          <h3>No cows match your search</h3>
          <p>Try adjusting your search terms</p>
        </div>
      ) : (
        <>
          <p>Showing {filteredCows.length} of {cows.length} cows</p>
          <div className="cow-list">
            {filteredCows.map(cow => (
              <CowCard
                key={cow.id}
                cow={cow}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CowList;