import React from 'react'
import week1 from '../../../images/week1.jpeg'
import week2 from '../../../images/week2.jpeg'
import week3 from '../../../images/week3.jpeg'
import week4 from '../../../images/week4.jpeg'

function Weekend() {
  return (
    <div className='Weekend'>
        <div className='weekend1'>
            <img src={week1} alt='text'/>
            <div className='week-text1'>
                <button>Weekend Discount</button>
                <h4>Drink Fresh Corn Juice</h4>
                <p>Good Taste</p>
                <h3><a href='#'><i className='fa fa-plus-circle'>Shop Now</i></a></h3>
            </div>
        </div>

        <div className='weekend2'>
            <img src={week2} alt='text'/>
            <div className='week-text2'>
                <button>Weekend Discount</button>
                <h4>Orgainc Lemon Flavored</h4>
                <p>Banana Chips</p>
                <h3><a href='#'><i className='fa fa-plus-circle'>Shop Now</i></a></h3>
            </div>
        </div>

        <div className='weekend3'>
            <img src={week3} alt='text'/>
            <div className='week-text-3'>
                <button>Weekend Discount</button>
                <h4>Nozes Pecanera Brasil</h4>
                <p>Chocolate Snacks</p>
                <h3><a href='#'><i className='fa fa-plus-circle'>Shop Now</i></a></h3>
            </div>
        </div>

        <div className='weekend4'>
            <img src={week4} alt='text'/>
            <div className='week-text-4'>
                <button>Weekend Discount</button>
                <h4>Strawberry Water Drinks</h4>
                <p>Flavors Awesome</p>
                <h3><a href='#'><i className='fa fa-plus-circle'>Shop Now</i></a></h3>
            </div>
        </div>
      
    </div>
  )
}

export default Weekend
