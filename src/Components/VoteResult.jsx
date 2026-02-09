const VoteResult = ({votes}) => {
    return (
        <div className="results">
            <h3>Results: </h3>

            <div className="result-row">
                <span>React</span>
                <span>{votes.React}</span>
            </div>

            <div className="result-row">
                <span>Angular</span>
                <span>{votes.Angular}</span>
            </div>

            <div className="result-row">
                <span>Vue</span>
                <span>{votes.Vue}</span>
            </div>
            
        </div>
    );
};

export default VoteResult