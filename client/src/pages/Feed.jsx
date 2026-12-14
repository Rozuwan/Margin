import { useEffect, useState } from "react";
import axios from "axios";
const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/feed");
        setPosts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {posts.map((post) => {
        return (
          <div key={post._id}>
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Feed;
