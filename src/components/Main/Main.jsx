import React, { useEffect, useState } from "react";
import SingleProducts from "../SingleProduct/SingleProducts";
import { RxCross2 } from "react-icons/rx";
import { ToastContainer, toast } from "react-toastify";

const Main = () => {
  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);

  const [price, setPrice] = useState(0);

  const [lovedItems, setLovedItems] = useState({});

  //fetch fake data

  useEffect(() => {
    fetch("./blog.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  const handleCart = (p) => {
    setLovedItems((prev) => ({
      ...prev,
      [p.id]: !prev[p.id],
    }));

    const isExist = cart.find((product) => product.id == p.id);
    if (!isExist) {
      setCart([...cart, p]);
      console.log("added successfully");
    } else {
      alert("Allready add in cart");
    }

    const newPrice = p.currentBidPrice;
    setPrice(price + newPrice);
  };

  const handleDelete = (id) => {
    const deletedItem = cart.find((item) => item.id === id);
    if (deletedItem) {
      const remain = deletedItem.currentBidPrice;
      setPrice(price - remain);
    }
    const newCart = cart.filter((item) => item.id != id);
    setCart(newCart);
  };
  const notify = () => toast("Selected item removed");

  //console.log(cart);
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

              <tbody className="">
                {products.map((product) => (
                  <SingleProducts
                    key={product.id}
                    product={product}
                    handleCart={handleCart}
                    lovedItems={lovedItems}
                  ></SingleProducts>
                ))}
              </tbody>
            </table>
            <ToastContainer />
          </div>

          {/* Right side Favorite */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-bold flex justify-center items-center gap-2 mb-4 text-gray-500">
              🤍 Favorite Items
            </h2>
            <div className="my-4 border-t-2">
              <div id="container" className="block">
                <h2 className="mt-2 text-xl font-bold text-center">
                  No favorites yet
                </h2>
                <p className="text-center">
                  Click the heart icon on any item to add it to yours favorites
                </p>
              </div>
            </div>
            <ul>
              {/* className="flex justify-between items-center border border-t-0
              p-2" */}
              {cart.map((item) => (
                <li key={item.id}>
                  <div className="flex my-4 items-center justify-between w-full p-3 bg-white rounded-xl shadow-sm border border-gray-400 hover:shadow-md transition">
                    {/* Left: Image */}
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt="Vintage Camera"
                        className="w-14 h-14 object-cover rounded-lg border"
                      />
                      {/* Info */}
                      <div>
                        <h3 className="font-semibold text-sm text-gray-800 truncate w-28">
                          {item.title.slice(0, 15)}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          ${item.currentBidPrice}
                        </p>
                        <p className="text-gray-400 text-xs">
                          Bids: {item.bidsCount}
                        </p>
                      </div>
                    </div>

                    {/* Right: Remove Button */}
                    <div>
                      <button
                        onClick={() => {
                          handleDelete(item.id);
                          notify();
                        }}
                        className="p-1 rounded-full hover:bg-red-50 transition"
                      >
                        <RxCross2 className="w-4 h-4 hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
              <ToastContainer />
            </ul>

            <div className="mt-4 pt-4 border-t-2 flex justify-between font-bold">
              <span className="text-gray-500">Total bids Amount</span>
              <span className="text-gray-500">${price}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
