

export default function DestinationCard({ destination }) {
  return (
    <>
    <li>
      <h2>{destination.name}</h2>
      <p>{destination.country}</p>
      <span>{destination.visited ? "Visited" : "Not Visited"}</span>
    </li>
    </>

  )
}