// js/api/storage.js

// =============================
// Local storage functions
// =============================

'use strict'; // Strict mode ON in local browser.

// Save JSON data
export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Load JSON data
export function load(key) {
  const value = localStorage.getItem(key);

  // Check if the value exists
  if (value === null) {
    return null;
  }

  // Convert JSON into JavaScript data
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return null;
  }
}
