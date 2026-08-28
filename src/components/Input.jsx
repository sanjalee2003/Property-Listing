
function Input({handleChange,value,title,name}) {
  return (
    <label className="Sidebar-labelcontainer">
        <input onChange={handleChange} type="radio" value ={value} name = {name} />
        <span className = "checkmark"></span>{title}
     </label>
  );
  
}

export default Input;