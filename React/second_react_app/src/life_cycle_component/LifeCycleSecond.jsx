import React, {Component} from 'react';

class LifeCycleSecond extends Component{

    constructor(props)
    {
        super(props);
        this.state={
            value : 0
        };
        console.log("Constructor Called...");
    }

    static getDerivedStateFromProps(props,state){
        console.log("getDerivedStateFromProps() method Called...");
        return null;
    }

    shouldComponentUpdate(nextProps, nextState){
        console.log("shouldComponentUpdate() method Called...");
        return true;
    }

    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log("getSnapshotBeforeUpdate() method Called...");
        return null;
    }

    componentDidUpdate(prevProps, prevState, snapshot){
        console.log("componentDidUpdate() method Called...");
    }

     componentDidMount(){
        console.log("componentDidMount Called...")
    }

    render(){
        console.log("render() method executed...")
        return(
            <div>
                <h1>Updating Phase :</h1>
                <h2>Value : {this.state.value}</h2>
                <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
            </div>
        )
    }
}

export default LifeCycleSecond;