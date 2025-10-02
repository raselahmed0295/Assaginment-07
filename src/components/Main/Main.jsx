import React from "react";

const Main = () => {
  return (
    <div className="bg-gray-100">
      <div className="p-10 mx-auto w-10/12">
        <h1 className="text-2xl font-bold text-gray-600">Active Auctions</h1>
        <p className="text-gray-500 mb-6">
          Discover and bid on extraordinary items
        </p>

        <div className="grid grid-cols-3 gap-6">
          {/* Left side table */}
          <div className="col-span-2 bg-white rounded-lg shadow p-8">
            <table className="w-full border-1 border-gray-300">
              <thead>
                <tr className="text-left border border-gray-300">
                  <th className="p-3 text-gray-500">Items</th>
                  <th className="p-3 text-gray-500">Current Bid</th>
                  <th className="p-3 text-gray-500">Time Left</th>
                  <th className="p-3 text-gray-500">Bid Now</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border border-gray-300 hover:bg-gray-50">
                  <td className="flex items-center gap-3 p-3">
                    <img
                      className="w-16 h-16 object-cover"
                      src="../../../assets/Bid1-min.png"
                      alt=""
                    />
                    <span className="text-gray-500">
                      1965 Gibson SG Electric Guitar
                    </span>
                  </td>
                  <td className=" p-3 text-gray-500">$2,850</td>
                  <td className=" p-3 text-gray-500">2 Days left</td>
                  <td className="p-3">
                    <button className="text-xl">🤍</button>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="flex items-center gap-3 p-3">
                    <img
                      className="w-16 h-16 object-cover"
                      src="../../../assets/Bid2-min.png"
                      alt=""
                    />
                    <span className="text-gray-500">
                      1965 Gibson SG Electric Guitar
                    </span>
                  </td>
                  <td className="p-3 text-gray-500">$2,850</td>
                  <td className="p-3 text-gray-500">2 Days left</td>
                  <td className="p-3">
                    <button className="text-xl">🤍</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Right side Favorite */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-bold flex justify-center items-center gap-2 mb-4 text-gray-500">
              🤍 Favorite Items
            </h2>

            <p className="text-gray-500 text-center">No favorites yet</p>

            <ul className="space-y-2">
              <li className="flex justify-between border-b pb-2 last:border-none">
                <span className="text-gray-500">Name</span>
                <span className="text-gray-500">Price</span>
              </li>
            </ul>

            <div className="mt-4 pt-4 border-t flex justify-between font-bold text-gray-300">
              <span className="text-gray-500">Total bids Amount</span>
              <span className="text-gray-500">$0000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
