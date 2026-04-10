import { updatesData } from '../../data/data';
import './Updates.css';

const Updates = () => {
    return (
        <div className='updates'>
            {
                updatesData.map((update, index) => (
                    <div className="updates-box" key={index}>
                        <img src={update.img} alt="" />

                        <div
                            className="updates-box__notice"
                        >
                            <div
                                className="updates-box__notice-info"
                            >
                                <span>{update.name} </span>
                                <span>{update.noti}</span>
                            </div>

                            <span
                                className="updates-box__notice-time"
                            >
                                {update.time}
                            </span>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Updates
