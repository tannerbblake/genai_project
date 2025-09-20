// src/api.ts
export async function getHello(): Promise<string> {
  const res = await fetch("/api/hello"); // Flask backend endpoint
  if (!res.ok) {
    throw new Error("Failed to fetch from backend");
  }
  const data = await res.json();
  return data.message;
}
