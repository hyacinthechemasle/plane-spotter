
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

console.log(API_BASE_URL);

if(!API_BASE_URL){
    throw new Error("Url is not recognised")
}


export async function getSightings(){
   const response = await fetch(`${API_BASE_URL}/sightings/`)

   if(!response.ok){
      throw new Error("HTTP Issue")
   }
    
   return response.json()
}

export async function createSighting(sighting){
    const response = await fetch(`${API_BASE_URL}/sightings/`, {
        method: "POST",
        headers: {
            "Content-Type" : "application/json",
        },
        body: JSON.stringify(sighting)
    })

    const data = await response.json();

    if(!response.ok){
        const error = new Error(`Unable to create sighting(${response.status}).`)
        error.details = data;
        throw error;
    }
  return data;
}

