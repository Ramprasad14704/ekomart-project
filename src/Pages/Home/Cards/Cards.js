import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import card1 from '../../../images/card1.jpeg'
import card2 from '../../../images/card2.jpeg'
import card3 from '../../../images/card3.jpeg'
import card4 from '../../../images/card4.jpeg'
import card5 from '../../../images/card5.jpeg'
import card6 from '../../../images/card6.jpeg'
import card7 from '../../../images/card7.jpeg'
import card8 from '../../../images/card8.jpeg'
import card9 from '../../../images/card9.jpeg'
import card10 from '../../../images/card10.jpeg'
function Cards() {
  return (
    <div className='Cards'>
        <div className='cards-header'>
            <div className='cards-header-left'>
                <h3>Weekly Best Selling Groceries</h3>
            </div>

            <div className='cards-header-right'>
                 <button>Frozen Foods</button> <button>Diet Foods</button> <button>Healthy Foods</button> <button>Vitamin Foods</button>
            </div>
        </div>

        <div className='Cards0'>
            <div className='cards1'>
                <Card style={{ width: '18rem' }}>
                    <img src={card1} alt='card'/>
                    <div className='title-card-1'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$29.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards2'>
                <Card style={{ width: '18rem' }}>
                    <img src={card2} alt='card'/>
                    <div className='title-card-2'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$57.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards3'>
                <Card style={{ width: '18rem' }}>
                    <img src={card3} alt='card'/>
                    <div className='title-card-3'>
                    <Card.Body>
                        <h5>Firebase business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$34.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards4'>
                <Card style={{ width: '18rem' }}>
                    <img src={card4} alt='card'/>
                    <div className='title-card-4'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$90.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>
            
            <div className='cards5'>
                <Card style={{ width: '18rem' }}>
                    <img src={card5} alt='card'/>
                    <div className='title-card-5'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$12.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

        </div>

        <div className='Cards1'>
            <div className='cards6'>
                <Card style={{ width: '18rem' }}>
                    <img src={card6} alt='card'/>
                    <div className='title-card-6'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$52.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards7'>
                <Card style={{ width: '18rem' }}>
                    <img src={card7} alt='card'/>
                    <div className='title-card-7'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$58.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards8'>
                <Card style={{ width: '18rem' }}>
                    <img src={card8} alt='card'/>
                    <div className='title-card-8'>
                    <Card.Body>
                        <h5>Firebase business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$35.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>

            <div className='cards9'>
                <Card style={{ width: '18rem' }}>
                    <img src={card9} alt='card'/>
                    <div className='title-card-9'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$45.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>
            
            <div className='cards10'>
                <Card style={{ width: '18rem' }}>
                    <img src={card10} alt='card'/>
                    <div className='title-card-10'>
                    <Card.Body>
                        <h5>Details  business makes your profit</h5>
                        <p>500g Pack</p>
                        <p>$62.00</p>
                         <Button>Add<i className='fa fa-opencart'></i></Button>
                        </Card.Body>
                    </div>
                    </Card>
            </div>
        </div>

    </div>

  )
}

export default Cards
