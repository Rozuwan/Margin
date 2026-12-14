import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UploadContent = () => {
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleForm = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("Posting...");

    try {
      await axios.post("http://localhost:3000/create-post", formData);
      navigate("/feed");
    } catch (err) {
      setStatus(err.response?.data?.message || err.message);
    }
  };

  return (
    <section>
      <div>
        <form onSubmit={handleForm}>
          <input type="file" name="image" accept="image/*" required />
          <input
            type="text"
            name="caption"
            placeholder="Enter Your Caption Here!"
          />
          <button>Post</button>
        </form>
        {status && <p>{status}</p>}
      </div>
    </section>
  );
};

export default UploadContent;
