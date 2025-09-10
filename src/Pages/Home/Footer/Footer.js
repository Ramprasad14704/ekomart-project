import React from 'react'
import pay from '../../../images/pay.png'

function Footer() {
  return (
    <div className='footer'>
        <div className='footer-top'>
            <div className='footer-top-1'>
                <h4>About Company</h4>
                <ul>
                    <li>Have Questions? Call us 24/7</li>
                    <li><h2><a href='#'>+234 1667 6728</a></h2></li>
                    <li><h5>Monday-Friday: 10:00am-7:00pm</h5></li>
                    <li><h5>Saturday: 8:00am - 6:00pm</h5></li>
                    <li><h5>Sunday: Service Close</h5></li>
                </ul>
            </div>

            <div className='footer-top-2'>
                <h4>Our Stores</h4>
                <ul>
                    <li><a href='#'>Delivery Information</a></li>
                    <li><a href='#'>Privacy Policy</a></li>
                    <li><a href='#'>Terms & Conditions</a></li>
                    <li><a href='#'>Support Center</a></li>
                    <li><a href='#'>Careers</a></li>
                </ul>
            </div>

            <div className='footer-top-3'>
                <h4>Shop Categories</h4>
                <ul>
                    <li><a href='#'>Contact Us</a></li>
                    <li><a href='#'>Information</a></li>
                    <li><a href='#'>About Us</a></li>
                    <li><a href='#'>Careers</a></li>
                    <li><a href='#'>Nest Stories</a></li>
                </ul>
            </div>

            <div className='footer-top-4'>
                <h4>Useful Links</h4>
                <ul>
                    <li><a href='#'>Cancellation & Returns</a></li>
                    <li><a href='#'>Peport Infringement</a></li>
                    <li><a href='#'>Payments</a></li>
                    <li><a href='#'>Shipping</a></li>
                    <li><a href='#'>FAQ</a></li>
                </ul>
            </div>

            <div className='footer-top-5'>
                <h4>Our Newsletter</h4>
                <p>Subscribe to the mailing list to receive updates one the new arrivals and other discounts</p>
                <form>
                    <input type='email' placeholder='Your email address'></input>
                    <button>Subscribe</button>
                </form>
                <p>I would like to receive news and special offer</p>
            </div>
        </div>

        <div className='footer-bottom'>
            <div className='footer-bottom-left'>
                <h5>Follow Us:</h5>
                <ul>
                    <li><button><i className='fa fa-facebook'></i></button></li>
                    <li><button><i className='fa fa-twitter'></i></button></li>
                    <li><button><i className='fa fa-youtube-play'></i></button></li>
                    <li><button><i className='fa fa-whatsapp'></i></button></li>
                    <li><button><i className='fa fa-instagram'></i></button></li>
                </ul>
            </div>

            <div className='footer-bottom-right'>
                <h5>Payment Accepts:</h5>
                <img src={pay} alt='text'/>
            </div>
        </div>
    </div>
  )
}

export default Footer
