import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const SingleProducts = ({ product, handleCart, lovedItems }) => {
  //const [isLoved, setIsLoved] = useState(false);
  //console.log(handleCart);

  //   const handleButton = () => {
  //     setIsLoved(!isLoved); // শুধু state আপডেট করবে
  //   };

  const isLoved = lovedItems[product.id];

  const notify = () => toast("item is added successfully");

  return (
    <tr className="border border-gray-300">
      <td className="flex items-center gap-3 p-3">
        <img className="w-16 h-16 object-cover" src={product.image} alt="" />
        <span className="text-gray-500">{product.title}</span>
      </td>
      <td className="p-3">${product.currentBidPrice}</td>
      <td className="p-3">{product.timeLeft}</td>
      <td className="p-3">
        <button
          //   onClick={handleButton}

          onClick={() => {
            if (!isLoved) {
              handleCart(product);
              notify();
            }
            document.getElementById("container").classList.add("hidden");
          }}
          disabled={isLoved}
          className={`text-xl transition ${
            isLoved ? "cursor-not-allowed" : ""
          }`}
          style={{ color: lovedItems[product.id] ? "red" : "gray" }}
        >
          <FaHeart />
        </button>
      </td>
    </tr>
  );
};

export default SingleProducts;
