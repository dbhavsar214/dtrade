import ChartView from "../Components/ChartView"
import PricePranel from "../Components/PricePanel"


const Page = () => {
  return (
    <div className="grid sm:grid-cols-12 gap-4 p-2 bg-gray-900/50 sm:min-h-screen">
      
      <div className="col-span-9 border border-gray-700 rounded-md bg-gray-800/40 p-2">
        <ChartView />
      </div>

      {/* Buy/Sell Panel */}
      <div className="col-span-3 border border-gray-700 rounded-md bg-gray-800/40 p-2">
        <PricePranel />
      </div>
    </div>
  )
}

export default Page