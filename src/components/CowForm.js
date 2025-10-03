import React, { useState, useEffect } from 'react';

const CowForm = ({ onSubmit, editingCow, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    image: '',
    notes: '',
    weight: '',
    status: 'Active'
  });

  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (editingCow) {
      setFormData(editingCow);
      setImagePreview(editingCow.image || '');
    } else {
      setFormData({
        name: '',
        breed: '',
        image: '',
        notes: '',
        weight: '',
        status: 'Active'
      });
      setImagePreview('');
    }
  }, [editingCow]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'image') {
      setImagePreview(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.breed) {
      alert('Cow name and breed are required!');
      return;
    }

    onSubmit(formData);
    if (!editingCow) {
      setFormData({
        name: '',
        breed: '',
        image: '',
        notes: '',
        weight: '',
        status: 'Active'
      });
      setImagePreview('');
    }
  };

  const commonBreeds = ['Holstein', 'Jersey', 'Angus', 'Hereford', 'Simmental', 'Charolais', 'Limousin', 'Brahman', 'Guernsey', 'Ayrshire'];

  return (
    <div className="form-container">
      <h2>{editingCow ? 'Edit Cow' : 'Add New Cow to Herd'}</h2>
      {editingCow && (
        <div className="edit-badge">Editing: {editingCow.name}</div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Cow Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter cow name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="breed">Breed *</label>
          <select
            id="breed"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            required
          >
            <option value="">Select Breed</option>
            {commonBreeds.map(breed => (
              <option key={breed} value={breed}>{breed}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="weight">Weight (kg)</label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight in kilograms"
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Sold">Sold</option>
            <option value="Deceased">Deceased</option>
            <option value="Transferred">Transferred</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="image">Cow Picture URL</label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/cow-image.jpg"
          />
        </div>

        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" onError={(e) => {
              e.target.style.display = 'none';
            }} />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes about this cow..."
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingCow ? 'Update Cow' : 'Add Cow to Herd'}
          </button>
          {editingCow && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CowForm;