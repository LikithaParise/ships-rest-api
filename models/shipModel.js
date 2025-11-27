// In-memory storage for ships
let ships = [];
let currentId = 1;

class Ship {
  constructor(name, type, registrationNumber, capacity, email) {
    this.id = currentId++;
    this.name = name;
    this.type = type || 'Unknown';
    this.registrationNumber = registrationNumber || '';
    this.capacity = capacity || 0;
    this.email = email || '';
    this.dateTime = new Date().toISOString();
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }
}

// Ship operations
const shipOperations = {
  // Get all ships
  getAll() {
    return ships;
  },

  // Get ship by ID
  getById(id) {
    return ships.find(ship => ship.id === parseInt(id));
  },

  // Create new ship
  create(shipData) {
    const newShip = new Ship(
      shipData.name,
      shipData.type,
      shipData.registrationNumber,
      shipData.capacity,
      shipData.email
    );
    ships.push(newShip);
    return newShip;
  },

  // Update ship
  update(id, shipData) {
    const shipIndex = ships.findIndex(ship => ship.id === parseInt(id));
    if (shipIndex === -1) {
      return null;
    }

    const ship = ships[shipIndex];
    
    if (shipData.name !== undefined) ship.name = shipData.name;
    if (shipData.type !== undefined) ship.type = shipData.type;
    if (shipData.registrationNumber !== undefined) ship.registrationNumber = shipData.registrationNumber;
    if (shipData.capacity !== undefined) ship.capacity = shipData.capacity;
    if (shipData.email !== undefined) ship.email = shipData.email;
    
    ship.updatedAt = new Date().toISOString();
    
    ships[shipIndex] = ship;
    return ship;
  },

  // Delete ship
  delete(id) {
    const shipIndex = ships.findIndex(ship => ship.id === parseInt(id));
    if (shipIndex === -1) {
      return false;
    }
    ships.splice(shipIndex, 1);
    return true;
  },

  // Clear all ships (for testing)
  clearAll() {
    ships = [];
    currentId = 1;
  }
};

module.exports = shipOperations;
