import Header from "./components/Header"
import Guitar from "./components/Guitar"
import Footer from "./components/Footer"
import { useState } from "react"
import { db } from "./data/guitarras"

function App(){

    const [guitars, setGuitars] = useState(db)
    const [cart, setCart] = useState([])

    const addGuitar = (guitar) => {
        console.log('Recibe guitar', guitar.nombre)
        const idExists = cart.findIndex( g => g.id === guitar.id )
        if(idExists === -1){
          const newCart = [...cart,{
            ...guitar,
            cantidad: 1
          }]
          setCart(newCart)
        } else {
          const newCart = [...cart]
          newCart[idExists].cantidad++
          setCart(newCart)
        }
    }

  return (
    <>
    <Header />
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>


        <div className="row mt-5">
        {
            guitars.map(guitar => <Guitar
                                    key={guitar.id} 
                                    addGuitar={addGuitar}
                                    guitar={guitar}
                                    />)
        }
            
        </div>
    </main>
    <Footer />
    </>
  )
}

export default App