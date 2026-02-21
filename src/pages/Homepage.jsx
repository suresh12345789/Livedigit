import React from 'react'
import Hearslider from '../Component/Home/Hearslider'
import Aboutus from '../Component/Home/Aboutus'
import Servicesour from '../Component/Home/Servicesour'
import Support from '../Component/Home/Support'
import OurProcess from '../Component/Home/OurProcess'
import Clients from '../Component/Home/Clients'
import Clientslogs from '../Component/Home/Clientslogs'
import Contant from '../Component/Home/Contant'

const Homepage = () => {
    return (
        <div className="bg-black">
            <Hearslider />
            <Aboutus />
            <Support />  
            <Servicesour />
            <OurProcess />
            <Clients/>
            <Clientslogs/>
            <Contant/>  
        </div>
    )
}

export default Homepage