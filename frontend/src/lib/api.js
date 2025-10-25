export async function fetchServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services?populate=*`);
  if (!res.ok) throw new Error("Failed to fetch services");
  return res.json();
}

export async function fetchAbout() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/about?populate=*`);
    if (!res.ok) {
      console.warn("Failed to fetch About data", res.status, res.statusText);
      return null;
    }

    const contentType = res.headers.get("content-type"); 
    if (contentType && contentType.includes("application/json")) {
      return await res.json();
    } else {
      console.warn("About API did not return JSON");
      return null;
    }
  } catch (err) {
    console.error("Fetch About failed:", err);
    return null;
  }
}


export async function fetchContact() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact?populate=*`);
    
    if (!res.ok) {
      console.warn("Failed to fetch Contact data", res.status, res.statusText);
      return null;
    }

    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await res.json();
    } else {
      console.warn("Contact API did not return JSON");
      return null;
    }

  } catch (err) {
    console.error("Fetch Contact failed:", err);
    return null;
  }
}
