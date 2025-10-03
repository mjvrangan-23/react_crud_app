const STORAGE_KEY = 'cattle_herd_data';

// Sample initial data
const initialCows = [
  {
    id: '1',
    name: 'Bessie',
    breed: 'Holstein',
    dateAdded: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1545469806-33c48d3ef25f?w=400&h=300&fit=crop',
    notes: 'Very productive milk cow',
    weight: '650',
    status: 'Active'
  },
  {
    id: '2',
    name: 'Daisy',
    breed: 'Jersey',
    dateAdded: '2024-02-20',
    image: 'https://images.unsplash.com/photo-1534336491766-84ff6a5d4c87?w=400&h=300&fit=crop',
    notes: 'Gentle and friendly',
    weight: '450',
    status: 'Active'
  },
  {
    id: '3',
    name: 'Buttercup',
    breed: 'Angus',
    dateAdded: '2024-03-10',
    image: 'https://images.unsplash.com/photo-1564087040903-93c56785570c?w=400&h=300&fit=crop',
    notes: 'Beef cattle, very healthy',
    weight: '800',
    status: 'Active'
  }
];

const initializeCows = () => {
  const existingCows = localStorage.getItem(STORAGE_KEY);
  if (!existingCows) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCows));
  }
};

export const cowService = {
  getAllCows: () => {
    initializeCows();
    const cows = localStorage.getItem(STORAGE_KEY);
    return cows ? JSON.parse(cows) : [];
  },

  addCow: (cowData) => {
    const cows = cowService.getAllCows();
    const newCow = {
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split('T')[0],
      ...cowData
    };
    cows.push(newCow);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cows));
    return newCow;
  },

  updateCow: (cowId, cowData) => {
    const cows = cowService.getAllCows();
    const cowIndex = cows.findIndex(cow => cow.id === cowId);
    if (cowIndex !== -1) {
      cows[cowIndex] = { ...cows[cowIndex], ...cowData };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cows));
      return cows[cowIndex];
    }
    return null;
  },

  deleteCow: (cowId) => {
    const cows = cowService.getAllCows();
    const filteredCows = cows.filter(cow => cow.id !== cowId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredCows));
    return true;
  },

  searchCows: (query) => {
    const cows = cowService.getAllCows();
    if (!query) return cows;
    
    const lowerQuery = query.toLowerCase();
    return cows.filter(cow => 
      cow.name.toLowerCase().includes(lowerQuery) ||
      cow.breed.toLowerCase().includes(lowerQuery) ||
      cow.notes.toLowerCase().includes(lowerQuery)
    );
  }
};