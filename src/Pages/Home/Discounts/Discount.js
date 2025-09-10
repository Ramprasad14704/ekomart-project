import React, { useState } from 'react'
import discount from '../../../images/discount.jpeg'
import discount2 from '../../../images/discount2.jpeg'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import card1 from '../../../images/card1.jpeg'
import card2 from '../../../images/card2.jpeg'
import card3 from '../../../images/card3.jpeg'
import card4 from '../../../images/card4.jpeg'

function Discount() {
    const[quantity,setQuantity] = useState(0)
    const[quantity1,setQuantity1] = useState(1)
    const[quantity2,setQuantity2] = useState(2)
    const[quantity3,setQuantity3] = useState(3)
    const increment = () => setQuantity(prev => prev+1);
     const decrement = () => setQuantity(prev => prev-1);
      const increment1 = () => setQuantity1(prev => prev+1);
     const decrement1 = () => setQuantity1(prev => prev-1);
      const increment2 = () => setQuantity2(prev => prev+1);
     const decrement2 = () => setQuantity2(prev => prev-1);
      const increment3 = () => setQuantity3(prev => prev+1);
     const decrement3 = () => setQuantity3(prev => prev-1);
  return (
    <div className='Discount'>
        <div className='discount'>
            <h2>Products With Discounts</h2>
        </div>
     
        <div className='Cards-1'>
           <div className='card-1'>
            <img src={discount} alt='card'/>
            <div className='discount-text-1'>
                <h3>Organic flavour<br/> fresh juice</h3>
                <h5>only</h5>
                <h3>$15.00</h3>
            </div>
            
           </div>

           <div className='card-2'>
            <Card style={{ width: '18rem' }}>
                
                    <img src={card1} alt='card'/>

                <div className='right-text-1'>
                <Card.Body>
                    <h4>Details  business makes your profit</h4>
                    <p>500g Pack</p>
                    <p>$29.00</p>
                        <button id='overall' className='overall-btn'>
                        <button id="quantity" className="quantity-btn">{quantity}</button>
                    <button id='decrement' onClick={decrement}>-</button>
                    <button id='increment' onClick={increment}>+</button>
                    </button>
                    <Button>Add<i className='fa fa-opencart'></i></Button>
                </Card.Body>
                </div>
            </Card>

           </div>

           <div className='card-3'>
            <Card style={{ width: '18rem' }}>
                <img src={card2} alt='card'/>
                <Card.Body>
                    <div className='title2'>
                    <h4>Firebase business makes your profit</h4>
                    <p>500g Pack</p>
                    <p>$50.00</p>
                      <button id='overall1' className='overall-btn1'>
                        <button id="quantity1" className="quantity-btn1">{quantity1}</button>
                    <button id='decrement1' onClick={decrement1}>-</button>
                    <button id='increment1' onClick={increment1}>+</button>
                    </button>
                    <Button>Add<i className='fa fa-opencart'></i></Button>
                    </div>
                </Card.Body>
            </Card>
           </div>

        </div>

        <div className='Cards-2'>
           <div className='card-4'>
            <img src={discount2} alt='card'/>
            <div className='discount-text-2'>
                <h3>Organic flavour<br/> fresh juice</h3>
                <h5>only</h5>
                <h3>$15.00</h3>
            </div>
           </div>

           <div className='card-5'>
            <Card style={{ width: '18rem' }}>    
                <img src={card3} alt='card'/>
                <Card.Body>
                    <div className='title1'>
                    <h4>Details business makes your profit</h4>
                    <p>500g Pack</p>
                    <p>$90.00</p>
                     <button id='overall2' className='overall-btn2'>
                        <button id="quantity2" className="quantity-btn2">{quantity2}</button>
                    <button id='decrement2' onClick={decrement2}>-</button>
                    <button id='increment2' onClick={increment2}>+</button>
                    </button>
                    <Button>Add<i className='fa fa-opencart'></i></Button>
                    </div>
                </Card.Body>
            </Card>

           </div>

           <div className='card-6'>
            <Card style={{ width: '18rem' }}>
                <img src={card4} alt='card'/>
                <Card.Body>
                    <div className='title2'>
                    <h4>Netiyfy business makes your profit</h4>
                    <p>500g Pack</p>
                    <p>$19.00</p>
                     <button id='overall3' className='overall-btn3'>
                        <button id="quantity3" className="quantity-btn3">{quantity3}</button>
                    <button id='decrement3' onClick={decrement3}>-</button>
                    <button id='increment3' onClick={increment3}>+</button>
                    </button>
                    <Button>Add<i className='fa fa-opencart'></i></Button>
                    </div>
                </Card.Body>
            </Card>
           </div>
        </div>
    </div>
  )
}

export default Discount
