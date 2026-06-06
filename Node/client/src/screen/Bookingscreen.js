import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';

function Bookingscreen() {
  const { roomid } = useParams();

  const [loading, setloading] = useState(true);
  const [error, seterror] = useState();
  const [room, setroom] = useState();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setloading(true);
        const response = await axios.post('http://localhost:5000/api/rooms/getallroombyid', { roomid });
        setroom(response.data);  // Assuming response.data is the room object
        console.log(response.data);
        setloading(false);
      } catch (error) {
        console.error(error);
        seterror(true);
        setloading(false);
      }
    };

    fetchData();
  }, [roomid]);

  return (
    <div className='m-5'>
      {loading ? (
        <h1><Loader/></h1>
      ) : error ? (
        <h1><Error/></h1>
      ) : (
        <div>
          <div className='row justify-content-center mt-5 bs'>
            <div className='col-md-6'>
              <h1>{room.name}</h1>
              <img src={room.imageurls[0]} className='bigimg' alt='Room' />
            </div>
            <div className='col-md-5'>
              <div style ={{textAlign:'right'}}>
                <h1>Booking Details</h1>
              <hr/>
              <b>
                <p>Name :</p>
                <p>From Date</p>
                <p>To Date</p>
                <p>Max Count :{room.maxcount}</p>
              </b>
              </div>


              <div style ={{textAlign:'right'}}>
                <b>
                  <h1>Amount</h1>
                  <hr/>
                  <p>Total Days :</p>
                  <p>Rent Per Day : {room.rentperday}</p>
                  <p>Amount</p>
                </b>
              </div>
              
              <div style ={{float:'right'}}>
                <button className ='btn btn-primary'>Pay Now</button>
              </div>



            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bookingscreen;
