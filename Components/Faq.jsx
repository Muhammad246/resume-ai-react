import gsap from "gsap";
import { useState, useRef, useEffect } from "react";

function Faq() {

    const faqRef = useRef(null);

    useEffect(() => { 
        
        gsap.to(faqRef.current, { 
            
            y: -200,
            duration: 1,
            opacity: 0,
            ease: "power2.out",

            scrollTrigger: {
                trigger: faqRef.current,
                start: "top 1%",
                end: "bottom 9%",
                toggleActions: "play none none reverse"
            },
        });

    }, []);

    const [expandedSections, setExpandedSections] = useState({
        1: false,
        2: false,
        3: false,
        4: false
    });

    const togglePadding = (sectionId) => {
        setExpandedSections((prev) => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }));
    };

    const faqItems = [
        {
            id: 1,
            question: "Is there an AI tool for creating resumes?",
            answer: "Yes, Wonderin AI is a powerful tool that uses advanced algorithms to help you create professional resumes tailored to your career goals."
        },
        {
            id: 2,
            question: "Is Wonderin's AI resume builder worth it?",
            answer: "Absolutely! Wonderin's resume AI saves you time and provides you with a resume that's optimized for success, increasing your chances of landing interviews."
        },
        {
            id: 3,
            question: "How do I get AI to rewrite my resume?",
            answer: "With Wonderin AI, it's simple. Just upload your existing resume, and our AI algorithms will provide instant suggestions and rewrites to improve its effectiveness."
        },
        {
            id: 4,
            question: "Is there an AI tool for creating resumes?",
            answer: "Absolutely! Wonderin's resume AI saves you time and provides you with a resume that's optimized for success, increasing your chances of landing interviews."
        }
    ];

    return (
        <>
            <div className="faq" ref={faqRef}>
                <h1 >FAQ</h1>
                {faqItems.map((item) => (
                    <div key={item.id} className="faq-box" onClick={() => togglePadding(item.id)}>
                        <h3>
                            {item.question} <span className="para">{expandedSections[item.id] ? "−" : "+"}</span>
                        </h3>
                        <h5 style={{ display: expandedSections[item.id] ? "block" : "none" }}>
                            {item.answer}
                        </h5>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Faq;