import React from 'react'
import card1 from '../../../images/card1.svg'
import card2 from '../../../images/card2.svg'
import card3 from '../../../images/card3.svg'
import card4 from '../../../images/card4.svg'
import card5 from '../../../images/card4.svg'
function Small() {
  return (
    <div>
      <div className='small-container'>
        <div className='first-card'>
            <img src={card1} alt='dollar'/>
            <div className='horizontal'>
                <h5>Wide Assortment</h5>
                <p>Orders $50 or more</p>
            </div>
        </div>

        <div className='second-card'>
            <img src={card2} alt='dollar'/>
            <div className='horizontal'>
                <h5>Easy Return Policy</h5>
                <p>Orders $50 or more</p>
            </div>
        </div>

          <div className='third-card'>
            <img src={card3} alt='dollar'/>
            <div className='horizontal'>
                <h5>Best Prices & Offers</h5>
                <p>Orders $50 or more</p>
            </div>
        </div>

          <div className='fourth-card'>
            <img src={card1} alt='dollar'/>
            <div className='horizontal'>
                <h5>Support 24/7</h5>
                <p>Orders $50 or more</p>
            </div>
        </div>

          <div className='fifth-card'>
            <img src={card4} alt='dollar'/>
            <div className='horizontal'>
                <h5>Best Prices & Offers</h5>
                <p>Orders $50 or more</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Small
