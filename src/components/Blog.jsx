// Components
import BlogCard from "./BlogCard";

// Data
import { blogCardItem } from "../constant/data";

const Blog = () => {
  return (
    <section id="blog" className="section bg-gray-100 pb-[120px] md:pb-[150px]">
      <div className="container">
        <div className="md:flex md:justify-between md:items-center">
          <h2>Recent Blog</h2>
          <a href="#" className="hover:underline">
            View All Posts
          </a>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {blogCardItem.map((item, index) => (
            <BlogCard
              key={index}
              imgUrl={item.imgUrl}
              title={item.title}
              text={item.text}
              post={item.postDate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
