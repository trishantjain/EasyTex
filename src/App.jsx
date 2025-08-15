import Card from "./Components/Card";
import Navbar from "./Components/Navbar"

function App() {

  const cardDetails = [
    {
      title: "Production",
      body: "Pabitra Margherita, India's Textile Ambition: Aiming for $100 Bn in Exports by 2030"
    },
    {
      title: "Fashion",
      body: "Indian International Garment Fair: Gateway to Global Fashion"
    },
    {
      title: "Business",
      body: "Doodlage weaves fashion with 'Purpose & Craft'"
    }
  ]

  return (
    <div>
      <Navbar />
      <h1 className="text-center text-xl mt-6 font-bold py-8">
        Recent Devlopments in Textile Industry
      </h1>

      <div className="bg-amber-50 py-24">
        <div className="relative grid grid-cols-3 gap-3">Around the World</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 sm:px-6 lg:px-10 max-w-screen-xl mx-auto">
          {cardDetails.map((card, index) => (
            <div key={index} className="bg-white p-4 shadow-lg rounded-lg">
              <Card title={card.title} body={card.body} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )

}
export default App;