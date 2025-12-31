import { Component } from "react";

class Child extends Component {

    constructor(props) {
        console.log("ChildComponent: Constructor");
        super(props)
        this.state = {
            count: 0
        }
    }

    componentDidMount() {
        console.log("ChildComponent: componentDidMount");
        return null
    }

    shouldComponentUpdate(nextProps, nextState) {
        console.log("ChildComponent: shouldComponentUpdate");
        if(this.state.count !== nextState.count){
            return true;
        }
        else{
            return false;
        }
    }

    componentDidUpdate() {
        console.log("ChildComponent: componentDidUpdate");
    }

    componentWillUnmount() {
        console.log("ChildComponent: componentWillUnmount");
    }

    render() {
        return (
            <div>
                <h3>Count: {this.state.count}</h3>
                <button onClick={() => this.setState({count: this.state.count+1})}>Increment</button>
            </div>
        )
    }
}

export default Child;