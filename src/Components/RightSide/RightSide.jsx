import CustomerReviews from '../CustomerReviews/CustomerReviews';
import Updates from '../Updates/Updates';
import './RightSide.css';
 
const RightSide = () => {
    return (
        <div className='right-side'>
            <div className="right-side__top">
                <h3>Updates</h3>
                <Updates />
            </div>

            <div className="right-side__bottom">
                <h3>Customer Reviews</h3>
                <CustomerReviews />
            </div>
        </div>
    )
}

export default RightSide
