import { useState } from "react";
function Show() {
  const [show, setShow] = useState(false);
  const handleShowContent = () => {
    setShow(!show);
  };
  return (
    <div>
      <button onClick={handleShowContent}>
        {show === true ? "Hide" : "Show"}
      </button>

     {show &&<div className="content">
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
          quidem non, quam pariatur quae eveniet temporibus libero corrupti eum
          nam nesciunt, explicabo magnam, quo magni molestias. Libero corporis
          totam maxime?
        </p>
      </div> }
    </div>
  );
}
export default Show;
