import { Link } from 'react-router-dom'


export default function Header() {
  return (
    <header>
      <div className="header-contents">
        <h1>
          <Link to="/">Shopee</Link>
        </h1>
        <Link className="cart-icon" to="/cart">
          <img src="./images/download1.png"alt='cart-icons' />
          <div className='cart-item-count'>
          </div>
        </Link>
      </div>
    </header>
  )
}