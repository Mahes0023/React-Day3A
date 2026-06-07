import React from 'react'
import { useState } from 'react'  
import Hero from '../assets/hero.png'

function Card() {
    const [rating, setRating] = useState(0)  
  return (
    
        <div className="card">
            <img src={Hero} className="card-img-top" alt="..."/>

            <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                
                <div className="mb-2">                                             
                    {[1, 2, 3, 4, 5].map((star) => (                                 
                        <span                                                          
                        key={star}                                                   
                        onClick={() => setRating(star)}                              
                        style={{                                                     
                            cursor: 'pointer',                                         
                            color: star <= rating ? '#ffc107' : '#e4e5e9',             
                            fontSize: '24px',                                          
                            marginRight: '5px'                                         
                        }}                                                           
                    >                                                              
                    ★                                                            
                    </span>                                                        
                ))}                                                              
                <span className="ms-2 text-muted">({rating} / 5)</span>          
                </div> 

                <a href="#" className="btn btn-primary">Go somewhere</a>
            </div>
            
        </div>
  )
}

export default Card