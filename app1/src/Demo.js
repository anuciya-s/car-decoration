// import React, { createContext, useContext, useState } from "react";

// // Create DemoContext here


// function Demo() {
//    const [input, setInput] = useState({
    
//   });
 
//  function handlesubmit(event){
//   event.preventDefault();
//   console.log(input);
//   if (input.fname.trim() === "") {
//       setErrors({ ...errors, fname: "Name is mandatory" });
//     } else {
//       setErrors({ ...errors, fname: "" });
//       console.log(input); // form data as object
//     }
  
//  }
//  function handlechange(event){
// setInput({...input,[event.target.name]:event.target.value})
//  }

// // function validate(){
// // fname=$("#name").val();
// // //if the user didnt given input as empty
// // if(fname==""){
// // $("#err1").css("visibility","visible")
// // ans1= false
// // }
// // else{
// //  $("#err1").css("visibility","hidden")  
// // ans1= true 
// // }

//   return (
//     <div>
//      <form onSubmit={handlesubmit}>
// <input type='text' placeholder='Enter your name ' name="fname" id="name" onChange={handlechange}></input>
//   <p style="color:red;visibility: hidden;"id="err1">name is manadory </p>
//    <input type='text' placeholder='Enter your moile no'name="mobile"onChange={(event)=>{setInput({...input,mobile:event.target.value})}}></input>
//    <input type='email' placeholder='Enter your email'name="email"onChange={(event)=>{setInput({...input,email:event.target.value})}}></input>
//    <input type='password' placeholder='Enter your password 'name="pass"onChange={(event)=>{setInput({...input,pass:event.target.value})}}></input>
//   <input type='password' placeholder='confirm password 'name="cpass"onChange={(event)=>{setInput({...input,cpass:event.target.value})}}></input>
//     <button type="submit">Click</button>
//      </form>
//     </div>
//   );
// }

// export default Demo;
import React, { useState } from "react";

function Demo() {
  const [input, setInput] = useState({
    fname: "",
    mobile: "",
    email: "",
    pass: "",
    cpass: ""
  });

  const [submitted, setSubmitted] = useState(false); // track if submit is clicked

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInput(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateField = () => {
    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    return (
      input.fname.trim() !== "" &&
      input.mobile !== "" &&
      mobileRegex.test(input.mobile) &&
      input.email !== "" &&
      emailRegex.test(input.email) &&
      input.pass !== "" &&
      passRegex.test(input.pass) &&
      input.cpass !== "" &&
      input.cpass === input.pass
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true); // mark form as submitted
    if (validateField()) {
      console.log("Form data:", input); // dictionary-like object
      alert("Form submitted successfully!");
      setInput({ fname: "", mobile: "", email: "", pass: "", cpass: "" });
      setSubmitted(false); // reset submit state after successful submit
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          name="fname"
          value={input.fname}
          onChange={handleChange}
        />
        <p style={{ color: "red", visibility: submitted && !input.fname.trim() ? "visible" : "hidden" }}>
          Name is mandatory
        </p>

        <input
          type="text"
          placeholder="Enter your mobile no"
          name="mobile"
          value={input.mobile}
          onChange={handleChange}
        />
        <p style={{
          color: "red",
          visibility: submitted && (input.mobile === "" ? true : !/^[6-9]\d{9}$/.test(input.mobile)) ? "visible" : "hidden"
        }}>
          {input.mobile === "" ? "Mobile is mandatory" : "Invalid mobile number"}
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          value={input.email}
          onChange={handleChange}
        />
        <p style={{
          color: "red",
          visibility: submitted && (input.email === "" ? true : !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.email)) ? "visible" : "hidden"
        }}>
          {input.email === "" ? "Email is mandatory" : "Invalid email"}
        </p>

        <input
          type="password"
          placeholder="Enter your password"
          name="pass"
          value={input.pass}
          onChange={handleChange}
        />
        <p style={{
          color: "red",
          visibility: submitted && (input.pass === "" ? true : !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(input.pass)) ? "visible" : "hidden"
        }}>
          {input.pass === "" ? "Password is mandatory" : "Invalid password"}
        </p>

        <input
          type="password"
          placeholder="Confirm password"
          name="cpass"
          value={input.cpass}
          onChange={handleChange}
        />
        <p style={{
          color: "red",
          visibility: submitted && (input.cpass === "" ? true : input.cpass !== input.pass) ? "visible" : "hidden"
        }}>
          {input.cpass === "" ? "Confirm password is mandatory" : "Passwords do not match"}
        </p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Demo;
