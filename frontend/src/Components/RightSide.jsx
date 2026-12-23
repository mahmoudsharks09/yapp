import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { GraffitiWall } from "./Doodles";

// The right side of the page: the graffiti and the tags of the loaded posts
const RightSide = () => {
  const posts = useSelector((state) => state.posts.items);
  const tags = [...new Set(posts.flatMap((post) => post.tags))].slice(0, 10);

  return (
    <aside className="right-side">
      <div className="card mb-3">
        <GraffitiWall />
      </div>
      {tags.length > 0 && (
        <div className="card card-body">
          <h2 className="section-title mt-0">Tags to explore</h2>
          <div className="tag-list">
            {tags.map((tag) => (
              <Link key={tag} to={`/search/${encodeURIComponent(tag)}`} dir="auto">
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default RightSide;
