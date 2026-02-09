const VoteButton = ({name,onVote})=>{
    return(
        <div>
            <button className="vote-btn" onClick={()=>onVote(name)}>Vote {name}</button>
        </div>
    );
};
export default VoteButton