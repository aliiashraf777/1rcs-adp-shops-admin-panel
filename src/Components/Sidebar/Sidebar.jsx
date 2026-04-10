import './Sidebar.css';
import { shopImgs } from '../../Utils/images';
import { sidebarData } from '../../data/data';
import { UilSignOutAlt, UilBars } from '@iconscout/react-unicons';
import { useState } from 'react';
import { motion } from 'framer-motion';
 
const Sidebar = () => {

    const [itemSelected, setItemSelected] = useState(0);
    const [sidebarExpanded, setSidebarExpanded] = useState(true);

    const sidebarVariants = {
        true: {
            left: '0'
        },
        false: {
            left: '-60%'
        }
    }

    return (
        <>
            <div
                className='sidebar-menuI'
                style={sidebarExpanded ? { left: '60%' } : { left: '5%' }}
                onClick={() => setSidebarExpanded(!sidebarExpanded)}
            >
                <UilBars />
            </div>

            <motion.div
                className='sidebar'
                variants={sidebarVariants}
                animate={window.innerWidth <= 768 ? `${sidebarExpanded}` : ''}
            >

                {/* logo */}
                <div className="sidebar__logo">
                    <img src={shopImgs.Logo} alt="" />
                    <p>
                        Sh<span>o</span>ps
                    </p>
                </div>

                {/* menu */}
                <ul className="sidebar__menu">
                    {sidebarData.map((item, index) => (
                        <li
                            className={`sidebar__menu-item ${itemSelected === index ? 'active' : ''}`}
                            key={index}
                            onClick={() => setItemSelected(index)}
                        >
                            <div className="sidebar__menu-item__icon">
                                <item.icon />
                            </div>
                            <span className="sidebar__menu-item__text">
                                {item.text}
                            </span>
                        </li>
                    ))}

                    {/* <div className="sidebar__menu-item">
                    <UilSignOutAlt />
                </div> */}
                </ul>
            </motion.div>
        </>
    )
}

export default Sidebar
