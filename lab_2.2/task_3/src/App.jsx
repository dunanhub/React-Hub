import { useState } from 'react'
import Section from './components/Section'
import ProductList from './components/ProductList'

function App() {
  return(
    <main>
      <Section title="Products">
        {/* ProductList передает как children в Section */}
        <ProductList />
      </Section>
    </main>
  )
}

export default App
