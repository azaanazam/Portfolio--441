import React from "react";
import './Home.css'
import myImage from './images/img-3.jpg';

function Home () {
 
    return(
        <>
        <div className="sky">
          <div className="kite-wrapper">
            
            <div className="text">
              <div>
                <h1>Hey There, I'm</h1>
                <h2>Azan Azam</h2>
                <p>Web Developer</p>
              </div>
            </div>

          </div>

          <div className="box-container">
            <img src={myImage} alt="Azan Azam" className="box-2" />
          </div>

        </div>
        </>
    )
}

export default Home;