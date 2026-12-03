
import SightingCard from '../components/SightingCard.jsx'

function Home({sightings, isLoading, error}) {
 if(isLoading){
    return (
        <main className="Page">
            <p>Loading Sightings</p>
        </main>
    );
 }
 
 if(error){
    return(
      <main className="Page">
        <h2> Recent Sightings </h2>
        <p className="form-error">{error}</p>
      </main>
    );
 }
 return (
    <main className="page">
        <h2> Recent Sightings</h2>
        {sightings.length === 0 ? (<p> No Sightings Posted yet</p>) : (
        <section className="card-grid">
            {sightings.map(sighting => (
                <SightingCard key={sighting.id} {...sighting} />
            ))}
        </section>)}
    </main>

 );
}

export default Home