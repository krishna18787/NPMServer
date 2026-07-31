window.API_BASE_URL = 'https://npmserver-production.up.railway.app/';

window.apiUrl = function apiUrl(path) {
  return `${window.API_BASE_URL}${path}`;
};
