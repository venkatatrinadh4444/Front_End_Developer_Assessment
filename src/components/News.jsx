
import moment from "moment";

const News = ({ data }) => {
  return (
    <div className="flex flex-wrap gap-5 justify-center my-6 md:mx-10 mx-4">
      {data?.length > 0 &&
        data?.map((eachItem, index) => {
          return (
            <div
              key={index}
              className="w-[80%] sm:w-64 rounded-md shadow-md shadow-indigo-200 hover:scale-105 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <img
                  src={eachItem.urlToImage}
                  alt={eachItem.author}
                  className="rounded-t-md w-full h-[180px]"
                />
                <p className="text-gray-900 px-2 mb-2 font-medium">
                  {eachItem.title}
                </p>

                <div className="flex justify-between pr-4 pl-2 items-center">
                  <p className="text-sm text-gray-800">
                    {moment(eachItem.publishedAt).format("MMM DD,YYYY")}
                  </p>
                </div>
              </div>

              <div className="text-center my-4 text-white group">
                <a
                  href={eachItem.url}
                  target="_blank"
                  className="bg-orange-500 px-4 py-1 rounded-full group-hover:text-white group-hover:bg-black group-hover:transition-all group-hover:duration-500"
                >
                  Read More
                </a>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default News;
