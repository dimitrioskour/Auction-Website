const API_URL = "http://localhost:4000/api/user";
import authHeaders from '../utils/useAuthHeader';

export async function getProfile(id) {
  const endpoint = id ? `${API_URL}/profile/${id}` : `${API_URL}/profile`;
  console.log("Resolved endpoint:", endpoint);
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
    });
    if (!res.ok) throw new Error("Failed to fetch profile");
    return await res.json();
  } catch (err) {
    console.error("Error fetching profile:", err);
    throw err;
  }
}

export async function updateProfile(id, updatedData) {
  console.log("Updating user with:", updatedData);
  try {
    const res = await fetch(`${API_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Failed to update user");
    return await res.json();
  } catch (err) {
    console.error("Error updating user:", err);
    throw err;
  }
}