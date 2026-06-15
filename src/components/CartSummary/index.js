import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      const totalAmount = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )

      const totalItems = cartList.length // IMPORTANT FIX

      const onRemoveAll = () => {
        removeAllCartItems()
      }

      return (
        <div className="cart-summary-container">
          <h1 className="order-total-value">
            Order Total: <span>Rs {totalAmount}/-</span>
          </h1>

          <p className="total-items">{totalItems} Items in cart</p>

          <button type="button" className="checkout-button">
            Checkout
          </button>

          <button
            type="button"
            className="remove-all-button"
            onClick={onRemoveAll}
          >
            Remove All
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
