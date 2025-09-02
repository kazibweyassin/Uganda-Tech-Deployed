/**
 * API Service for connecting to the backend
 * Contains all the methods for interacting with the backend API
 */

// Base API URL - would come from environment variables in a real app
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

/**
 * Get all resources with optional type filter
 * @param {string} type - Optional resource type filter (job, tutorial, meetup)
 * @returns {Promise<Array>} Array of resource objects
 */
export const getResources = async (type = null) => {
  try {
    const queryParam = type ? `?type=${type}` : '';
    const response = await fetch(`${API_BASE_URL}/api/resources${queryParam}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching resources:', error);
    throw error;
  }
};

/**
 * Get a single resource by ID
 * @param {number} id - The resource ID
 * @returns {Promise<Object>} The resource object
 */
export const getResourceById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/resources/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching resource with ID ${id}:`, error);
    throw error;
  }
};

/**
 * Create a new resource
 * @param {Object} resourceData - The resource data to create
 * @returns {Promise<Object>} The created resource
 */
export const createResource = async (resourceData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/resources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resourceData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating resource:', error);
    throw error;
  }
};

// Export a default object with all API methods
const apiService = {
  getResources,
  getResourceById,
  createResource,
};

export default apiService;
