import React from 'react';

class Firstcomp extends React.Component{
    constructor(){
        super();
        this.state = {
            count:0,
            aim:"To create Counter using class based Components"
        };
        console.log("constructor")

    }
    render(){
        return(

            <>
            <h2>{this.state.aim}</h2>
            <h2>{this.state.count}</h2>

            <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>

            <button onClick={()=>this.setState({count:this.state.count-1})}>Decrement</button>

            </>
        )
    }
}
export default Firstcomp