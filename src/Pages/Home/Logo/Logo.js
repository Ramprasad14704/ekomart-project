import React from 'react';
import Logoimg from '../../../images/logo-01.svg'

function Logo() {
  return (
    <div className='Logo'>
      <div className='Logo-left'>
        <img src={Logoimg}/>
      </div>

      <div className='search'>
        <div className='from-style'>
          <form>
            <input type='text' placeholder='Search Product'></input>
            <button>Search<i className='fa fa-search'></i></button>
          </form>
        </div>
      </div>

      <div className='right-side-buttons'>
        <div className='account'>
          <button><i className='fa fa-user'></i>Account</button>
        </div>

        <div className='compare'>
          <button><i className='fa fa-code-fork'></i></button>
        </div>

        <div className='whishlist'>
          <button><i className='fa fa-heart-o'></i>Whishlist</button>
        </div>

        <div className='cart'>
          <button><i className='fa fa-opencart'></i>Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Logo
