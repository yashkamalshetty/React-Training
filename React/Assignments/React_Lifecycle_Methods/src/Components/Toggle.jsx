import { Component } from "react";
import Child from "./Child";

class Toggle extends Component {

    constructor(props) {
        super(props)
        this.state = {
            show: true,
            appState: 0
        }
    }

    componentDidMount() {
        this.interval = setInterval(() => {
            this.setState({ 
                appState: Math.random()
            });
        },5000)
    }

    toggleChild = () => {
        this.setState({show: !this.state.show});
    }

    render() {
        return (
            <div>
                <h1>React Lifecycle Demo</h1>
                <button onClick={this.toggleChild}>Toggle Child Component</button>
                {
                    this.state.show && <Child/>
                }
            </div>
        )
    }
}

export default Toggle;