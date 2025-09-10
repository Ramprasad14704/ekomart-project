import React from 'react'

function BottomHeader() {
  return (
    <div className='BottomHeader'>
        <div className='Bottom-Header-left'>
            <ul>
                <li><a href='#'>About Us</a></li>
                <li><a href='#'>My Account</a></li>
                <li className='wishlist'><a href='#'>Wishlist</a></li>
                <h4> We deliver to your everyday from 7:00 to 22:00</h4>
            </ul>
        </div>
        
        <div className='Bottom-Header-right'>
          <div className='Bottom-Header-right1'>
            <ul>
              <li className='language-dropdown'>
                English<i className='fa fa-angle-down'></i>
                <ul className='dropdown-1'>
                  <button>
                  <li><a href='#'>Italian</a></li>
                  <li><a href='#'>Russian</a></li>
                  <li><a href='#'>USA</a></li>
                  </button>
                </ul>
              </li>
            </ul>
          </div>

          <div className='Bottom-Header-right2'>
            <ul>
              <li className='usd-dropdown'>
                USD<i className='fa fa-angle-down'></i>
                <ul className='dropdown-2'>
                  <button>
                  <li><a href='#'>Rubol</a></li>
                  <li><a href='#'>Rupi</a></li>
                  <li><a href='#'>Euro</a></li>
                  </button>
                </ul>
              </li>
            </ul>
          </div>

          <div className='Bottom-Header-right3'>
            <h4><a href='#'>Track Order</a></h4>
          </div>

        </div>
    </div>
  )
}

 export default BottomHeader
