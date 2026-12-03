import {useState, useEffect} from 'react'
import { createSighting } from '../services/sightingsApi';



function AddSighting({onAddSighting}){
 const [error, setError] = useState("");

 const emptyForm = {
    registration : "",
    aircraftType: "",
    airport: "",
    spotter: "", 
    notes:"",
    sightedAt:"",
 }

 const[formData, setFormData] = useState(emptyForm);
 const[loading, setLoading] = useState(false);

 const[isSubmitting, setIsSubmitting] = useState(false);
 const[success, setSuccess] = useState("");

 function handleChange(event){
   const { name, value, files } = event.target;

   if(name == "aircraftPhoto"){
     setFormData( (current) => ({
         ...current,
         [name]: files[0]
     }));
     return;
   }
   setFormData( (current) => ( {
      ...current,
      [name]: value
   }));
 }

 function formatApiError(error){
    if(!error.details){
      return error.message
    }
    
    return Object.entries(error.details)
            .map(([field, messages]) => {
              const text = Array.isArray(messages)
                     ? messages.join(" ")
                     : String(messages);
                  return `${field}: ${text}`;
                 })
                 .join(" ");
 }

 async function handleSubmit(event){
   /*
     Use setream function to run check that no fields are empty, returning boolean
     if boolean is validated then we need to trigger set error event, otherwise create onAddSighting
   */ 
  const requiredValues = [
      formData.registration,
      formData.aircraftType,
      formData.airport,
      formData.spotter,
      formData.sightedAt,
  ];
   const hasEmptyRequiredField = requiredValues.some((value) => value.trim() === "");
   event.preventDefault(); /* Stop default website behaviour */

   if(hasEmptyRequiredField){
      setError("Please complete every required field");
      return;
   }

   setIsSubmitting(true);
   setError("");
   
   try{
    await onAddSighting(formData);
    setFormData(emptyForm);
    setSuccess("Sighting Posted Successfully");
   }catch(error){
     setError(formatApiError(error));
     setSuccess("");
   }finally{
     setIsSubmitting(false);
   }
 }


 return(
    <main className="page"
    >
     <h2> Add a Sighting</h2>
      {/* one form pair with the labels (four labels) inside and state change logic*/}
      <form className="sighting-form" onSubmit={handleSubmit}>
         {/* each prop from Sighting Card is given a label and input section*/}
         <label>
          Registration
         <input
           type="text"
           name="registration"
           placeholder="Registration of Aircraft"
           value={formData.registration}
           onChange={handleChange}
         />
         </label>

         <label>
          Aircraft Photo
         <input
           type="file"
           name="aircraftPhoto"
           placeholder="Upload Image"
           accept=".jpg,.jpeg,.png"
           onChange={handleChange}
         />
         </label>

         <label>
          Aircraft Type
         <input
           name="aircraftType"
           placeholder="Choose Aircraft type"
           value={formData.aircraftType}
           onChange={handleChange}
         />
         </label>

         <label>
          Airport
         <input
           name="airport"
           placeholder="Name of Airport"
           value={formData.airport}
           onChange={handleChange}
         />
         </label>

         <label>
            Spotter
            <input
             name="spotter"
             placeholder="Name of Spotter"
             value={formData.spotter}
             onChange={handleChange}
            />
         </label>

         <label>
           Notes
           <textarea
             name="notes"
             value={formData.notes}
             onChange={handleChange}
           />
         </label>
                
         <label>
           Date and Time sighted
           <input 
             type="datetime-local"
             name="sightedAt"
             value={formData.sightedAt}
             onChange={handleChange}
           />
         </label>
         {error && <p className="form-errror">{error}</p>}
         {success && <p className="form-success">{success}</p>}
         <button type="submit" disabled={isSubmitting}> {isSubmitting ? "Posting..." : "Post Sighting"}</button>
      </form>
    </main>
 );
}

export default AddSighting;