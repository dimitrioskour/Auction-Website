const API_URL = "http://localhost:4000/admin";
import authHeaders from '../utils/useAuthHeader';

export async function getAllUsers() {
  try {
    const res = await fetch(`${API_URL}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
    });
    if (!res.ok) throw new Error("Failed to fetch my all users");
    return await res.json();
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err;
  }
}

export async function changeUserApprovalStatus(userId, isApproved) {
  try {
    const res = await fetch(`${API_URL}/user/${userId}/approval`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify({ isApproved }),
    });

    if (!res.ok) throw new Error("Failed to update approval status");
    return await res.json();
  } catch (err) {
    console.error("Error updating approval status:", err);
    throw err;
  }
}