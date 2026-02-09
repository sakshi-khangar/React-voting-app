import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VoteButton from './Components/VoteButton';
import VoteResult from './Components/VoteResult';

function App() {
  const [votes,setVotes] = useState({
    React : 0,
    Angular : 0,
    Vue : 0
  });

  // vote badhane ka function
  const addVote = (tech) => {
    setVotes({
      ...votes,
      [tech]:votes[tech]+1 
    });
  };

  return (
    <>
      <div className='app'>
        <h1>Voting App</h1>
        <p>Best Frontend Technology?</p>

        <VoteButton name="React" onVote={addVote}/>
        <VoteButton name="Angular" onVote={addVote}/>
        <VoteButton name="Vue" onVote={addVote}/>

        
        <hr />

        <VoteResult votes={votes}/>
      </div>
    </>
  )
}

export default App
