// Thin wrapper over fetch for the Neon API.
async function request(path, options) {
  let res;
  try {
    res = await fetch(path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    return { ok: false, errors: {}, error: 'Network error. Please check your connection and try again.' };
  }
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    return { ok: false, errors: data.errors || {}, error: data.error || 'Something went wrong. Please try again.' };
  }
  return data;
}

export const submitEnquiry = (payload) =>
  request('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) });

export const submitReview = (payload) =>
  request('/api/reviews', { method: 'POST', body: JSON.stringify(payload) });

export const fetchReviews = () => request('/api/reviews');
