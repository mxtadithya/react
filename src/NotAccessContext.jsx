import React, { useContext } from 'react'
import Themecontext from './contexts/ThemeContext'
const NotAccessContext =()=>{
    const{theme}=useContext(Themecontext)
    console.log(theme);
    return(
        <div>NotAccessContext</div>
    )
    
}
export default  NotAccessContext
  
