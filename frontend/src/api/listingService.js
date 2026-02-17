const API_URL = "http://localhost:4000/api"
import authHeaders from '../utils/useAuthHeader';

export async function getListingById(id) {
  const res = await fetch(`${API_URL}/public/listings/${id}`);
  if (!res.ok) throw new Error("Failed to fetch listing");
  return await res.json();
}

export async function getMyListings() {
  try {
    const res = await fetch(`${API_URL}/user/myListings`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
    });
    if (!res.ok) throw new Error("Failed to fetch my listings");
    return await res.json();
  } catch (err) {
    console.error("Error fetching listings:", err);
    throw err;
  }
}

export async function getMyPurchases(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });

  const res = await fetch(`${API_URL}/user/purchases?${params.toString()}`, {
    headers: authHeaders(),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch purchases');
  return data;
}

export async function updateListing(id, updatedData) {
  console.log("Updating listing with:", updatedData);
  try {
    const res = await fetch(`${API_URL}/listings/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Failed to update listing");
    return await res.json();
  } catch (err) {
    console.error("Error updating listing:", err);
    throw err;
  }
}

export async function deleteListing(id) {
  try {
    const res = await fetch(`${API_URL}/listings/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
    });
    if (!res.ok) throw new Error("Failed to DELETE LISTING");
    return await res.json();
  } catch (err) {
    console.error("Error DELETING LISTING:", err);
    throw err;
  }
}

export async function createListing(data) {
  try {
    const res = await fetch(`${API_URL}/listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create listing: ${errorText}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error creating listing:", err);
    throw err;
  }
}

export async function searchListings(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      query.append(key, value);
    }
  });

  const res = await fetch(`${API_URL}/public/search?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to search listings");
  return res.json();
}

export async function placeBid(itemId, amount) {
  try {
  const res = await fetch(`${API_URL}/listings/${itemId}/bid`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify({ amount }),
  });

  const data = await res.json();
  console.log("Bid response:", data);

  if (!res.ok) throw new Error(data.error || "Failed to place bid");
  return data;
} catch (err) {
  console.error("Bid error:", err);
  throw err;
}
}

export async function buyNow(itemId) {
  const res = await fetch(`${API_URL}/listings/${itemId}/buy`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to buy item");
  return data;
}

export async function exportListingsAsXML() {
  const res = await fetch(`${API_URL}/admin/export-listings`, {
    method: "GET",
    headers: {
      "Content-Type": "application/xml",
      ...authHeaders(),
    },
  });

  if (!res.ok) throw new Error("Failed to export listings");
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "listings.xml";
  a.click();
}