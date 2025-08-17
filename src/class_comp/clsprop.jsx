import React from 'react';

class Classprop extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            count:0,
            a:"create Counter using class based Components, props are passed from another component"
            
        };
        console.log("constructor",props)

    }
    render(){
          console.log("Rendering =>", this.state.a, this.state.count, this.props.user);

        return(

            <>
             <h2>{this.state.a}</h2>
            <h2>{this.state.count}</h2>
            <h2>{this.props.user}</h2>
           

            <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>

             <button onClick={() => this.setState({ count: 0 })}>
                    Reset
                </button>

            <button onClick={()=>this.setState({count:this.state.count-1})}>Decrement</button>

            </>
        )
    }
}
export default Classprop