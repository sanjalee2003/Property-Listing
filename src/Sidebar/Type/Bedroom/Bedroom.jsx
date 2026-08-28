import './Bedroom.css';
import Input from '../../../components/Input';

function Bedroom({ handleChange }) {
  return (
    <div className="Bedroom">
      <h4 className="Sidebar-title">Bedrooms</h4>
      <label className="Sidebar-labelcontainer">
        <input onChange={handleChange} type="radio" value="" name="bedrooms" />
        <span className="checkmark"></span> All
      </label>

      <Input
        handleChange={handleChange}
        value="5"
        title="Up to 5 Bedrooms"
        name="bedrooms"
      />
      <Input
        handleChange={handleChange}
        value="10"
        title="Up to 10 Bedrooms"
        name="bedrooms"
      />
    </div>
  );
}

export default Bedroom;