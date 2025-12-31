import React, {Component} from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {hasError: true};
    }

    componentDidCatch(error, errorInfo) {
        console.log("Error Caught by Error Boundary: ",error, errorInfo);
    }
    render() {
        if(this.state.hasError) {
            return <p>Something Went Wrong : Please Try After Some Time...</p>
        }

        return this.props.children;
    }
}

export default ErrorBoundary;