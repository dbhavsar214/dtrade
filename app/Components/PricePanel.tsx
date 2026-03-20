'use client'
import React, { useEffect, useRef } from "react";

const PricePranel = () => {
  const buyRef = useRef<HTMLSpanElement>(null);
  const sellRef = useRef<HTMLSpanElement>(null);
  const spread : number = 0.50;

  //WebSocket Connection
  useEffect(()=>{

    const ws = new WebSocket("ws://localhost:9001");
    ws.onopen = () => console.log("Connected to Server");
    
    ws.onmessage = (event) =>{
      const message = JSON.parse(event.data);
      
      if(buyRef.current){
        buyRef.current.textContent = (message.price + spread).toFixed(2);
      }

      if(sellRef.current){
        sellRef.current.textContent = (message.price - spread).toFixed(2);
      }
      
    }
    return () => ws.close();
  }, []);
  return (
    <div className="w-full p-2">
  <div className="bg-gray-800/40 border border-gray-700 rounded-md p-2">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Buy Button */}
      <button className="h-20 border-2 rounded-lg focus:border-teal-400 flex flex-col justify-between p-2">
        <div className="text-left text-teal-400 text-sm sm:text-base">Buy</div>
        <span className="text-center text-2xl sm:text-3xl" ref={buyRef}></span>
      </button>

      {/* Sell Button */}
      <button className="h-20 border-2 rounded-lg focus:border-orange-400 flex flex-col justify-between p-2">
        <div className="text-right text-orange-400 text-sm sm:text-base">Sell</div>
        <span className="text-center text-2xl sm:text-3xl" ref={sellRef}></span>
      </button>
    </div>

    {/* Spread */}
    <div className="mt-2 text-center text-gray-200 text-sm sm:text-base">
      Spread: {spread.toFixed(2)}
    </div>
  </div>
</div>
  );
};
export default PricePranel;
