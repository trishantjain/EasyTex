import Navbar from "./Components/Navbar"

function App(){
  return(
        <div>
          <Navbar />
          <h1 className="text-center text-xl mt-6 font-bold py-8">
        Recent Devlopments in Textile Industry
      </h1>
      
       <div className="container mx-auto px-6 py-30 grid grid-cols-1 md:grid-cols-3 gap-6">
  
  <div className="bg-white rounded-lg shadow-md h-64 flex flex-col">
    <div className="bg-green-400 h-10 rounded-t-lg"></div> 
    <div className="p-6 py-12 flex-grow">
      <h3 className="text-lg font-bold mb-2 bg-green-400 rounded mr-30 px-3 text-white">Production</h3>
      <p className="font-serif">Pabitra Mgherita , India's Textile Ambition : Aiming for $100 an in Exports by 2030</p>
    </div>
  </div>

  
  <div className="bg-white rounded-lg shadow-md h-64 flex flex-col">
    <div className="bg-green-400 h-10 rounded-t-lg"></div>
    <div className="p-6 py-12 flex-grow">
      <h3 className="text-lg font-bold mb-2 bg-green-400 rounded mr-40 px-3 text-white ">Fashion</h3>
      <p className="font-serif">Indian International Garment Fair : Gateway to Global Fashion</p>
    </div>
  </div>

  
  <div className="bg-white rounded-lg shadow-md h-64 flex flex-col">
    <div className="bg-green-400 h-10 rounded-t-lg"></div>
    <div className="p-6 py-12 flex-grow">
      <h3 className="text-lg font-bold mb-2 bg-green-400 rounded mr-40 px-3 text-white">Business</h3>
      <p className="font-serif">Doodlage weaves fashion with "Purpose & Craft"</p>
    </div>
  </div>
</div>


        </div>
  )
  
}
export default App;