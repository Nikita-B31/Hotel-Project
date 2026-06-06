import React ,{useState} from 'react';
import { HashLoader } from "react-spinners";

function Loader() {
      let [loading, setLoading] = useState(true);
      let [color, setColor] = useState("#ffffff");

    const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};
  return (
    <div style={{marginTop:'150px'}}>
       <div className="sweet-loading text-center">
      

      <HashLoader
        color={'#000'}
        loading={loading}
        cssOverride={override}
        size={100}
      />
    </div>
    </div>
  );
}

export default Loader;
