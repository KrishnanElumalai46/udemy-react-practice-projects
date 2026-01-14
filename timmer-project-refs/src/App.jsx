import Player from './components/Player.jsx';
import TimmerChallenge from './components/TimmerChallenge.jsx'

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimmerChallenge title={'Easy'} targetTime={1}></TimmerChallenge>
        <TimmerChallenge title={'not Easy'} targetTime={5}></TimmerChallenge>
         <TimmerChallenge title={'tough'} targetTime={10}></TimmerChallenge>
          <TimmerChallenge title={'pro'} targetTime={15 }></TimmerChallenge>
      </div>
    </>
  );
}

export default App;
