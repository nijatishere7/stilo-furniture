const BlogCard = ({ imgUrl, title, text, post }) => {
  return (
    <div>
      <div className="rounded-lg overflow-hidden">
        <img src={imgUrl} alt={title} className="w-full" />
      </div>
      <div>
        <a
          href="#"
          className="mt-4 inline-block font-semibold text-xl hover:text-primaryClr duration-300"
        >
          <h3>{title}</h3>
        </a>
        <p className="mb-3 mt-1">{text}</p>
        <p>{post}</p>
      </div>
    </div>
  );
};

export default BlogCard;
