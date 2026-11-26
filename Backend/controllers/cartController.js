import userModel from "../models/userModel.js";
//add  products to user cart

const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;

    if (!itemId || !size) {
      return res.json({
        success: false,
        message: "itemId and size are required",
      });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    }

    const cartData = userData.cartData;

    if (cartData[itemId]) {
       if (cartData[itemId][size] ){
           cartData[itemId][size]  += 1
    } 
    else {
      cartData[itemId][size]= 1 
    }

  }else{
    cartData[itemId]={}
    cartData[itemId][size]=1
  }

    await userModel.findByIdAndUpdate(userId, { cartData })

    res.json({ success: true, message: "Added to cart" })

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message })
  }
};

// Update product quantity in user cart (quantity 0 removes the size)

//update  user cart

const updateCart = async (req, res) => {
//add get user cart

try {
    const { userId, itemId, size, quantity } = req.body

    // if (!itemId || !size || quantity === undefined) {
    //   return res.json({ success: false, message: 'itemId, size and quantity are required' })
    // }

    const userData = await userModel.findById(userId)
    let cartData = userData.cartData;

    cartData[itemId][size] =quantity
//     if (!userData) {
//       return res.json({ success: false, message: 'User not found' })
//     }
// }
 await userModel.findByIdAndUpdate(userId, { cartData })
  res.json({ success: true, message: "cart updated" })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
} 

const getUserCart = async (req, res) => {
 try {
    const { userId } = req.body

    const userData = await userModel.findById(userId)
    let cartData = userData.cartData;
    // if (!userData) {
    //   return res.json({ success: false, message: 'User not found' })
    // }

     res.json({ success: true, cartData: userData.cartData  })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}


export { addToCart, updateCart, getUserCart };
