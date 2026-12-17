import './App.css'
import recipies from '../recipies.json'
import ResitList from './components/ResitList/ResitList'
import Section from './components/Section/Section'
import Title from './components/Title/Title'



function App() {

  return (
    <>
    <Section>
    <Title text="Улюблені страви"/>
    <ResitList data={recipies}/>
    </Section>
    </>
  )
}

export default App
