
import { useEffect, useState } from "react";
import axios from "axios";
import { CircleX, Trash2 } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const Feed = () => {
  // Stores all posts fetched from the backend
  const [posts, setPosts] = useState([]);

  // Stores the post currently selected for the popup
  const [selectedPost, setSelectedPost] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all posts when the component loads
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/feed"
        );

        setPosts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Close the popup with Escape
  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  // Delete a post using its MongoDB ID
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/feed/${id}`);

      // Remove the deleted post from the feed
      setPosts((prevPosts) =>
        prevPosts.filter((post) => post._id !== id)
      );

      // Close the popup
      setSelectedPost(null);
    } catch (err) {
      console.log(err.message);
    }
  };

  if (loading)
    return (
      <p className="py-16 text-center font-display text-2xl text-muted">
        Loading...
      </p>
    );
  if (error)
    return (
      <p className="py-16 text-center font-display text-2xl">
        Error: {error}
      </p>
    );

  return (
    <section className="pb-8">
      {/* Display all uploaded images */}
      <div className="columns-1 gap-2 min-[480px]:columns-2 md:columns-3 lg:columns-4">
        {posts.map((post) => (
          <button
            key={post._id}
            type="button"
            onClick={() => setSelectedPost(post)}
            className="mb-2 block w-full break-inside-avoid overflow-hidden rounded-md border-2 border-border bg-surface"
          >
            <img
              src={post.image}
              alt={post.caption}
              loading="lazy"
              className="block w-full"
            />
          </button>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="py-16 text-center text-muted">
          No posts yet.
        </p>
      )}

      {/* Show popup only when a post is selected */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Post"
          className="fixed inset-0 z-50 flex items-center justify-center bg-text/70 p-4"
          onClick={() => setSelectedPost(null)}
        >
          {/* Stop clicks inside the card from closing the popup */}
          <div
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelectedPost(null)}
              className="absolute -top-4 -right-4 z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-border bg-surface text-muted transition-colors hover:text-danger"
            >
              <CircleX className="h-5 w-5" aria-hidden="true" />
            </button>

            <Card className="flex max-h-[85vh] w-full flex-col gap-5 overflow-y-auto p-5 sm:flex-row">
              {/* Larger selected image */}
              <img
                src={selectedPost.image}
                alt={selectedPost.caption}
                className="max-h-[60vh] w-full rounded border-2 border-border bg-background object-contain sm:w-1/2"
              />

              {/* Caption and delete button */}
              <div className="flex flex-1 flex-col">
                <div className="mt-2 rounded-md border-2 border-border bg-background p-4">
                  <p className="mb-2 text-lg font-bold tracking-wide text-border uppercase">
                     Description
                  </p>
                  <p className="max-h-[32vh] overflow-y-auto text-sm leading-relaxed wrap-words">
                    {selectedPost.caption || "Untitled"}
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  <Button
                    type="button"
                    variant="danger"
                    onClick={() => handleDelete(selectedPost._id)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </section>
  );
};

export default Feed;
