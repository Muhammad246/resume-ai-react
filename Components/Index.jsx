import { useRef, useEffect } from "react";
import gsap from "gsap";
import imga from "/src/assets/Capture.PNG";

function Index(){
    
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
        <div className="content">
              
            <div className="left"
                 ref={leftRef}
            >
                <h1>
                    AI Resume Builder:
                    Instant Resume Tailoring with AI
                </h1>
                <p>
                    Transform your job hunt with Wonderin AI, your personal resume architect, tailoring your <span>Resume</span> and cover letter to each job description effortlessly.
                </p> 
                  
                <button>Send FeedBack</button>
            </div>

            <div className="right"
                 ref={rightRef}
            >
                
                <img src={imga} alt="-" />

            </div>
            
        </div>         
    </>
    );
}

export default Index