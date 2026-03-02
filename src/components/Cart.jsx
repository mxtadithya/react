import useCart from "../contexts/Usecart";
function Cart() {
    

const Cart= ()=>{
    const{cart,removeFromCart,clearCart}=useCart();
    return(
        <div>
            <h2>cart</h2>
            {cart.length===0 && <p>cart is empty</p>}
            {cart.map((item)=>(
                <div key={item.id}>
                    <h4>{item.name}</h4>
                    <p>{item.price}</p>
                    <button onClick={()=>removeFromCart(item.id)}>
                        remove
                    </button>
                </div>
            ))}
            {cart.length>0 &&(
                <button onClick={clearCart}>clearCart</button>
            )}
        </div>
    )
}}
export default Cart