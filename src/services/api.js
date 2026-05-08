import axios from 'axios';

// Try multiple ISS data sources with fallbacks
export async function fetchISSPosition() {
  // Attempt 1: wheretheiss.at (usually CORS-friendly)
  try {
    const { data } = await axios.get('https://api.wheretheiss.at/v1/satellites/25544', { timeout: 4000 });
    return {
      latitude: data.latitude,
      longitude: data.longitude,
      altitude: data.altitude,
      velocity: data.velocity,
      speed: data.velocity || 27580, // velocity is already in km/h from this API
    };
  } catch (e) {
    console.warn('wheretheiss.at failed, trying fallback...', e.message);
  }

  // Attempt 2: open-notify via CORS proxy
  try {
    const { data } = await axios.get('https://corsproxy.io/?http://api.open-notify.org/iss-now.json', { timeout: 4000 });
    return {
      latitude: parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      altitude: 408,
      velocity: 7.66,
      speed: 27580,
    };
  } catch (e) {
    console.warn('open-notify fallback failed too:', e.message);
  }

  // Attempt 3: allorigins proxy
  try {
    const { data } = await axios.get('https://api.allorigins.win/raw?url=' + encodeURIComponent('http://api.open-notify.org/iss-now.json'), { timeout: 4000 });
    const parsed = typeof data === 'string' ? JSON.parse(data) : data;
    return {
      latitude: parseFloat(parsed.iss_position.latitude),
      longitude: parseFloat(parsed.iss_position.longitude),
      altitude: 408,
      velocity: 7.66,
      speed: 27580,
    };
  } catch (e) {
    console.warn('allorigins fallback also failed:', e.message);
  }

  return null;
}

export async function fetchAstronauts() {
  try {
    const { data } = await axios.get('https://corsproxy.io/?http://api.open-notify.org/astros.json', { timeout: 5000 });
    return data;
  } catch {
    try {
      const { data } = await axios.get('https://api.allorigins.win/raw?url=' + encodeURIComponent('http://api.open-notify.org/astros.json'), { timeout: 5000 });
      return typeof data === 'string' ? JSON.parse(data) : data;
    } catch {
      return { people: [] };
    }
  }
}

export async function fetchNews(page = 0, search = '') {
  let url = `https://api.spaceflightnewsapi.net/v4/articles/?limit=12&offset=${page * 12}`;
  if (search) url += `&search=${encodeURIComponent(search)}`;
  const { data } = await axios.get(url);
  return data;
}

export function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
