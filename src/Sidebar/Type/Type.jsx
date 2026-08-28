import './Type.css';
import Input from'../../components/Input';


function Type({handleChange}) {
  return (
    <div>
      <h4 className="Sidebar-title">Type</h4>
      <div>
         <label className ="Sidebar-labelcontainer">
          <input onChange = {handleChange} type ="radio" value ="" name ="type" />
          <span className='checkmark'></span>All
         </label>

         <Input 
         handleChange={handleChange}
         value="House"
         title="House"
         name = "type"
         />
        <Input 
         handleChange={handleChange}
         value="Apartment"
         title="Apartment"
         name = "type"
         />

        <Input 
         handleChange={handleChange}
         value="Commercial-land"
         title="Commercial-land"
         name = "type"
         />

<Input 
         handleChange={handleChange}
         value="Flat"
         title="Flats"
         name = "type"
         />
      </div>
    
     
     
         
         
      
     

     
      
    </div>
    
   
  );
}

export default Type;