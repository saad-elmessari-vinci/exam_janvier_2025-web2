import { useState, SyntheticEvent } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { TicketContext } from "../../../types";

const HomePage = () => {

   const { loginUser , authenticatedUser , clearUser} : TicketContext = useOutletContext();
  
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
  
    const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    try {
      await loginUser({ username, password });
      navigate("/");
    } catch (err) {
      console.error("LoginPage::error: ", err);
    }
  };
  
    const handleUsernameInputChange = (e: SyntheticEvent) => {
      const input = e.target as HTMLInputElement;
      setUsername(input.value);
    };
  
    const handlePasswordChange = (e: SyntheticEvent) => {
      const input = e.target as HTMLInputElement;
      setPassword(input.value);
    };
  
    if(authenticatedUser){
      return <div>
        <p>Welcome {authenticatedUser.username} !</p>
        <button style={{  background :"blue" , color : "white"}} onClick={()=> clearUser()} >Log out</button>
      </div>
    }

    return (
      <div>
        <h1>Connectez un utilisateur</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            value={username}
            type="text"
            id="username"
            name="username"
            onChange={handleUsernameInputChange}
            required
          />
          <label htmlFor="password">Password</label>
          <input
            value={password}
            type="password"
            id="password"
            name="password"
            onChange={handlePasswordChange}
            required
          />
          <button type="submit">S'authentifier</button>
        </form>
      </div>
    );
  };
  
  export default HomePage;
