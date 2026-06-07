import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'

function App() {
  return <>
    <Navbar/>

    <div className="container mt-4">                      
          <div className="row">                               
            <div className="col-md-4">                        
              <Card/>                                         
            </div>                                            
            <div className="col-md-4">                        
              <Card/>                                         
            </div>                                            
            <div className="col-md-4">                        
              <Card/>                                         
            </div>                                            
          </div>                                              
        </div> 
  </>
}

export default App