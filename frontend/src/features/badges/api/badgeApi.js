import api from '../../../utils/api';

export const getUserBadgesApi = async () => {
  try {
    const response = await api.get('/badges/my-badges');
    console.log('✅ API Response - /badges/my-badges:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching user badges:', error);
    throw error;
  }
};

export const getAllBadgesApi = async () => {
  try {
    const response = await api.get('/badges/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching all badges:', error);
    throw error;
  }
};

export const getBadgesByCategory = async (category) => {
  try {
    const response = await api.get(`/badges/category/${category}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching badges by category:', error);
    throw error;
  }
};

export const getBadgeLeaderboard = async (limit = 10, page = 1) => {
  try {
    const response = await api.get('/badges/leaderboard', {
      params: { limit, page }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching badge leaderboard:', error);
    throw error;
  }
};
