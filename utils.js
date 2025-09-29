const getRandomElement = arr => {
  if (!Array.isArray(arr)) throw new Error('Expected an array');
  return arr[Math.floor(Math.random() * arr.length)];
}

const makeObject = (key, val) => {
  if(key && val) {
    const newObject = {[key]: val}; // Fixed: added const and used computed property
    return newObject;
  }
}

module.exports = {
  getRandomElement,
  makeObject
};
