import './Price.css';
import Input from '../../../components/Input';

function Price({ handleChange }) {
  return (
    <div className="Price">
      <h4 className="Sidebar-title">Price</h4>
      <label className="Sidebar-labelcontainer">
        <input onChange={handleChange} type="radio" value="" name="price" />
        <span className="checkmark"></span> All
      </label>

      <Input
        handleChange={handleChange}
        value="10000000"
        title="Up to 10,000,000"
        name="price"
      />
      <Input
        handleChange={handleChange}
        value="60000000"
        title="Up to 60,000,000"
        name="price"
      />
      <Input
        handleChange={handleChange}
        value="100000000"
        title="Up to 100,000,000"
        name="price"
      />
    </div>
  );
}

export default Price;