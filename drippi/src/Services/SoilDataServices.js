
const API_BASE = "http://localhost:5000/api/SoilData"; // Change port if needed

export async function getAllSoilData() {
    const response = await fetch(API_BASE);
    if (!response.ok) throw new Error("Failed to fetch soil data");
    return response.json();
}

export async function getSoilDataById(id) {
    const response = await fetch(`${API_BASE}/${id}`);
    if (!response.ok) throw new Error("Failed to fetch soil data by id");
    return response.json();
}

export async function createSoilData(soilData) {
    const response = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(soilData)
    });
    if (!response.ok) throw new Error("Failed to create soil data");
    return response.json();
}

// Update an existing soil data entry
export async function updateSoilData(id, soilData) {
    const response = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(soilData)
    });
    if (!response.ok) throw new Error("Failed to update soil data");
    return response;
}

// Delete a soil data entry
export async function deleteSoilData(id) {
    const response = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE"
    });
    if (!response.ok) throw new Error("Failed to delete soil data");
    return response;
}
