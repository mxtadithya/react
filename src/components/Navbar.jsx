import useCart from "../contexts/Usecart"
const Navbar = () => {
  const { cart, total } = useCart();

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <h2>Mini Cart</h2>
      <p>Items in Cart: {cart.length}</p>
      <p>Total: ₹{total}</p>
    </nav>
  );
};

export default Navbar;