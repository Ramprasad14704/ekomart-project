import React from 'react'
import blog1 from '../../../images/blog1.jpeg'
import blog2 from '../../../images/blog2.jpeg'
import blog3 from '../../../images/blog3.jpeg'
import blog4 from '../../../images/blog4.jpeg'
import Card from 'react-bootstrap/Card';

function Blog() {
  return (
    <div className='Blog'>
        <div className='blog-header'>
            <h3>Latest Blog Post Insights</h3>
        </div>

        <div className='blogs'>
            <div className='blog1'>
                <Card style={{ width: '18rem' }}>
                    <img src={blog1} alt='card'/>
                    <Card.Body>
                       <ul>
                        <li><h6><i className='fa fa-clock-o'>15 Sep, 2023</i></h6></li>
                        <li><h6><i className='fa fa-file-o'>Modern Fashion</i></h6></li>
                       </ul>
                       <h3>Shion Fixation: Fueling Your Passion for All Things Stylish</h3>
                       <h5><a href='#'><i className='fa fa-plus-circle'></i>Read Details</a></h5>
                    </Card.Body>
                </Card>
            </div>

            <div className='blog2'>
                <Card style={{ width: '18rem' }}>
                    <img src={blog2} alt='card'/>
                    <Card.Body>
                       <ul>
                        <li><h6><i className='fa fa-clock-o'>15 Sep, 2023</i></h6></li>
                        <li><h6><i className='fa fa-file-o'>Modern Fashion</i></h6></li>
                       </ul>
                       <h3>Ashion Fixation: Fueling Your Passion for All Things Stylish</h3>
                       <h5><a href='#'><i className='fa fa-plus-circle'></i>Read Details</a></h5>
                    </Card.Body>
                </Card>
            </div>

            <div className='blog3'>
                <Card style={{ width: '18rem' }}>
                    <img src={blog3} alt='card'/>
                    <Card.Body>
                       <ul>
                        <li><h6><i className='fa fa-clock-o'>15 Sep, 2023</i></h6></li>
                        <li><h6><i className='fa fa-file-o'>Modern Fashion</i></h6></li>
                       </ul>
                       <h3> Fixation: Fueling Your Passion for All Things Stylish</h3>
                       <h5><a href='#'><i className='fa fa-plus-circle'></i>Read Details</a></h5>
                    </Card.Body>
                </Card>
            </div>

            <div className='blog4'>
                <Card style={{ width: '18rem' }}>
                    <img src={blog4} alt='card'/>
                    <Card.Body>
                       <ul>
                        <li><h6><i className='fa fa-clock-o'>15 Sep, 2023</i></h6></li>
                        <li><h6><i className='fa fa-file-o'>Modern Fashion</i></h6></li>
                       </ul>
                       <h3>Fashion Fixation: Fueling Your Passion for All Things Stylish</h3>
                       <h5><a href='#'><i className='fa fa-plus-circle'></i>Read Details</a></h5>
                    </Card.Body>
                </Card>
            </div>
        </div>
    </div>
  )
}

export default Blog
