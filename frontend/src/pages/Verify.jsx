import React from 'react'
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios'
import {toast} from "react-toastify";
  

const Verify = () => {
  const { navigate, token, setCartItems, backendUrl } = useContext(ShopContext);
  const [searchParams,setSearchParams] = useSearchParams();

  // Stripe redirects here like: /verify?success=true&orderId=123
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(
        backendUrl + "/api/order/verifyStripe",
        { success, orderId },
        { headers: { token } }
      )

      if (response.data.success) {
        setCartItems({})
        toast.success("Payment successful")
        navigate("/orders");
      } else {
        toast.error("Payment failed");
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
      toast.error( error.message);
      navigate("/cart");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);

 return(
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
      <p className="text-gray-600 text-sm">Verifying your payment...</p>
    </div>
  );
};

export default Verify

