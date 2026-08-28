import './Sidebar.css';
import Type from './Type/Type';
import Price from './Type/Price/Price';
import Bedroom from './Type/Bedroom/Bedroom';

function Sidebar({handleChange}) {
  
  return (
    <>
    <section className='Side-bar'>
      
      

      <Type handleChange = {handleChange} />
      <Bedroom handleChange = {handleChange} />
      <Price handleChange = {handleChange}/>



    </section>

    
    </>
  )
}

export default Sidebar;