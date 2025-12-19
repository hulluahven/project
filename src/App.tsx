import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
//   function test() {
//   console.log('Hello, world!');
//   let unusedVar = 1;
// }
//   console.log()
  return (
    <>
      <div className='flex justify-center'>
        
        <a href="https://vite.dev" target='_blank'>
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className='text-amber-700 font-bold'>Vite + React + TS + TW</h1>
      <div className="card">
      </div>
    </>
  )
}

export default App
