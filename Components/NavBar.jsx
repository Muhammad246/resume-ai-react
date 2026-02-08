import logoimg from "/src/assets/launch_2449848.png";

import { RiHeartFill } from "@remixicon/react";

function NavBar(){

    return(
        <>
            <div className="main">
            
            <div className="header">
                    
              <div className="logo">
                <img src={logoimg} alt="image" />
                <h2>Wonderin</h2>
              </div>
              
              <nav className="nav">

                  <ul className="nav-list">
                      
                      <li>Home</li>
                      <li>Resume AI</li>
                      <li>Stock AI</li>
                      <li>Contact</li>
                      <li>Blogs</li>
                      <li>Reviews</li>
                      <li>Sign Up</li>
                  </ul>

              </nav>

              <div className="login-section">
              <div className="login">
                <button>Login</button>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="30" fill="currentColor"><path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path></svg>
              </div>
              </div>

            </div>

            </div>
        </>
    );
}

export default NavBar