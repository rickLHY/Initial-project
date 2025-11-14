import "./Home.css";
import PostCard from "@/components/PostCard.tsx";
import Navigation from "@/components/Navigation.tsx";
import Button from "@/components/Button.tsx";
import { PlusIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="main-container">
      <div className="content-scroll">
        <div className="button-container">
          <Button
            className="new-post-button"
            onClick={() => navigate("/post/create")}
          >
            <PlusIcon className="md-icon" />
            <p>New Post</p>
          </Button>
        </div>
        <PostCard id={"1"} />
        <PostCard id={"2"} />
        <PostCard id={"3"} />
        <PostCard id={"4"} />
        <PostCard id={"5"} />
      </div>
      <div className="sticky-nav">
        <Navigation />
      </div>
    </div>
  );
}
