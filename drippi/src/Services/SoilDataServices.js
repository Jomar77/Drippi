const API_URL = "http://localhost:5228/api/SoilData/";

export async function getAllSoilData() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch soil data");
  return response.json();
}

export async function getCurrentSoildData(number) {
  const response = await fetch(API_URL + "latest/"+ number);
  if (!response.ok) throw new Error("Failed to fetch soil data");
  return response.json();
}
