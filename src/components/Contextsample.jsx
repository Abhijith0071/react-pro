import React, { useContext} from 'react'
import { myContext } from './Context';

function Contextsample() {
    const { username}= useContext(myContext);
  return (
    <div>
      {username}
        
    </div>
  )
}

export default Contextsample
