//passing props in class based components ---> comp.jsx, in super method we access it

import React from 'react'
import Classprop from './clsprop'

const Classprops = () => {
    let user="Thirumala"
    return (
        <div>
            <Classprop user={user}/>
        </div>
    )
}

export default Classprops