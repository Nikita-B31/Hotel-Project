import React , {useState,useEffect} from 'react';
import axios from "axios";
import Swal from 'sweetalert2'

function Loginscreen() {
    
    const[email , setemail] = useState('')
    const[password, setpassword] = useState('')
    

     async function Login(){
        const user={
            email,
            password
        }
        try {
             const result = await axios.post('/api/users/login', user);
            console.log(result.data); // handle response accordingly
            setpassword('')
            setemail('')
       Swal.fire({
        title: "User Login Successfully!",
        icon: "success"
      });
      localStorage.setItem('currentUser', JSON.stringify(result));
      window.location.href='/home';
      }catch (error) {
        console.error(error);
           Swal.fire({
                title: "Error...",
                icon: "success"
              });
      }
        console.log(user)
    }
      
    

  return (
    <div>
        <div className="row justify-content-center mt-5">
            <div className='col-md-5 mt-5'>

                <div className='bs'>
                    <h2>Login</h2>
                   
                    <input type = "text" className='form-control' placeholder="email"
                    value={email} onChange={(e)=>{setemail(e.target.value)}}/>
                    <input type = "text" className='form-control' placeholder="password"
                    value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
                    

                    <button className='btn btn-primary mt-3' onClick={Login}>Login</button>
                </div>


            </div>
        </div>
    </div>
  )
}

export default Loginscreen;