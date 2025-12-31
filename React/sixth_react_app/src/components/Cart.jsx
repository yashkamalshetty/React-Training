import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../new_redux/action";

function Cart(){

    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const totalAmount = cartItems.reduce((sum,item)=> sum + item.price * item.quantity, 0)

    return(
        <div>
            <h2>Cart Page: </h2>
            {cartItems.length === 0 && <p>Cart is Empty</p>}
            <ul>
                {cartItems.map((item, index) =>(
                    <li key={index}>{item.name} : {item.price} Rupees {item.quantity} items 
                    <button style={{marginLeft: '10px'}} onClick={() => dispatch(removeFromCart(item.id))}>
                        Remove Item
                    </button></li>
                ))}
            </ul>
            <div>
                Total Amount : {totalAmount} Rupees
            </div>
        </div>
    )
}

export default Cart;