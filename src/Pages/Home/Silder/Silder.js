import Carousel from 'react-bootstrap/Carousel';
import  slider from'../../../images/slider.png';
import slider2 from'../../../images/slider2.png';


function Silder() {
  return (
    <div className='Slider-content'>
    <Carousel>
      <Carousel.Item>
      <img src={slider} alt='text'/>
        <Carousel.Caption>
          <h3>Get up to 30% off on your first $200 purchase</h3>
          <p>Do not miss our amazing grocery deals.</p>
          <button>Shop Now</button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
       <img src={slider2} alt='text'/>
        <Carousel.Caption>
       <h3>Get up to 30% off on your first $200 purchase</h3>
          <p>Do not miss our amazing grocery deals.</p>
          <button>Shop Now</button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  );
}

export default Silder;
