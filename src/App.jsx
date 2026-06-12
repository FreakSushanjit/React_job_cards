import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import users from './jobList'

const App = () => {
  console.log("BI")
  console.log(users);
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App