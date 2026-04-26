import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GoogleAuth({ role }) {
  const navigate = useNavigate();

  useEffect(() => {
    /* global google */
    window.google.accounts.id.initialize({
      client_id: "878512077743-rk06t2cd4v5oj8450mo8horp7iqaigc1.apps.googleusercontent.com" , // put in .env
      callback: handleCredentialResponse,
    });

    window.google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      { theme: "outline", size: "large" }
    );
  }, []);

  const handleCredentialResponse = async (response) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/google", {
        credential: response.credential,
        role, // student or admin
      });

      const user = res.data.user;

      if (!user.phone) {
        // redirect to phone input page
        navigate(`/phone?userId=${user._id}`);
      } else {
        // go directly to dashboard
        navigate(user.role === "admin" ? "/admin" : "/student");
      }
    } catch (err) {
      console.error("Google Sign-in failed:", err);
    }
  };

  return <div id="googleBtn" className="w-full flex justify-center"></div>;
}
