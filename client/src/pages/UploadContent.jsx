import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";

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
      navigate("/");
    } catch (err) {
      setStatus(err.response?.data?.message || err.message);
    }
  };

  return (
    <section className="mx-auto max-w-xl py-12">
      <Card className="p-6 sm:p-8">
        <h1 className="font-display text-3xl">Create a post</h1>
        <div aria-hidden="true" className="mt-3 mb-6 h-px bg-border" />

        <form onSubmit={handleForm} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            Image
            <Input
              type="file"
              name="image"
              accept="image/*"
              required
              className="file:mr-3 file:cursor-pointer file:rounded file:border-2 file:border-border file:bg-background file:px-3 file:py-1 file:text-xs file:font-bold file:text-text file:transition-colors file:hover:bg-accent-light"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-bold">
            Caption
            <Input
              type="text"
              name="caption"
              maxLength={300}
              placeholder="Enter Your Caption Here!"
            />
          </label>

          <Button type="submit" className="self-start">
            Post
          </Button>
        </form>

        {status && (
          <p role="status" className="mt-4 text-sm text-muted">
            {status}
          </p>
        )}
      </Card>
    </section>
  );
};

export default UploadContent;
