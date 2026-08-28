import Buttons from "../components/Buttons";

import './Recommended.css';

function Recommended({handleClick}) {
  return (
    <>
    <div className='Recommended'>
      <h2 className='Recommended-title'>Recommended</h2>
      <div className='Recommended-btns'>
        <Buttons onClickHandler={handleClick} value="" title="All Properties" />
        <Buttons onClickHandler={handleClick} value="Sale" title="Sale" />
        <Buttons onClickHandler={handleClick} value="Rent" title="Rent" />
      </div>
    </div>
    </>
  );
}

export default Recommended;