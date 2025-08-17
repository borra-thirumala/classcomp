import React from 'react';

class Count extends React.Component{
    constructor(props){
        super(props)
        this.state={
            count:props.n
        }
        console.log(props.n)
    }
    handleDecrement=()=>{
        this.setState({count:this.state.count-1})
    }
    render(){
        return<>
        <h1>Passed count value 7 as prop from another component</h1>
        <h1>{this.state.count}</h1>
        <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>
         <button onClick={this.handleDecrement}>Decrement</button>
        </>
    }
}
export default Count