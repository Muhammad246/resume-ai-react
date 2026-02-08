import { useRef, useEffect } from "react";
import gsap from "gsap";
import imga from "/src/assets/Capture2.PNG";
import img1 from "/src/assets/Capture5.PNG";
import img2 from "/src/assets/Capture3.PNG";
import img3 from "/src/assets/Capture4.PNG";


function IndexTwo(){

    const leftRef = useRef(null);
    const rightRef = useRef(null);

    useEffect(() => { 
        
        gsap.to(leftRef.current, { 
            
            x: -200,
            duration: 0.8,
            opacity: 0,
            ease: "power2.out",

            scrollTrigger: {
                trigger: leftRef.current,
                start: "top -25%",
                end: "bottom -1%",
                toggleActions: "play none none reverse"
            },
        });

        gsap.to(rightRef.current, { 
            
            scale: 1.0,
            duration: 0.8,
            opacity: 0,
            ease: "power2.out",

            scrollTrigger: {
                trigger: rightRef.current,
                start: "top -25%",
                end: "bottom -1%",
                toggleActions: "play none none reverse"
            },
        });

    }, []);

    return(
       <>
          <div className="content-2">

            <div className="left-2"
                 ref={leftRef}
            >
                
                <img src={imga} alt="-" />

            </div>

            <div className="right-2"
                 ref={rightRef}
            >
            
                <h1>
                    Why Opt for Wonderin AI Resume Builder?
                </h1>
            
                <div className="box-div">

                <div className="boxes">
             
                        <div className="first-box"><img src={img1} alt="" /></div>
                        <div className="first-box-element">
                            <p><span>Streamlined Resume Crafting</span></p>
                            <p>Save hours and get more interviews</p>
                        </div>
    
                </div>

                <div className="boxes">
             
                        <div className="first-box"><img src={img2} alt="" /></div>
                        <div className="first-box-element">
                            <p><span>AI-Customized Resumes</span></p>
                            <p>Distinguish yourself with a resume uniquely tailored by our AI algorithms.</p>
                        </div>
    
                </div>

                <div className="boxes">
             
                        <div className="first-box"><img src={img3} alt="" /></div>
                        <div className="first-box-element">
                            <p><span>Optimized Resume Success</span></p>
                            <p>Increase your chances of landing interviews with a resume that perfectly aligns with job postings.</p>
                        </div>
    
                </div>

                </div>
            
            </div>

        </div>         

       </>
    );

}

export default IndexTwo