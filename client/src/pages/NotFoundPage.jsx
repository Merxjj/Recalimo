import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-fade-up">
      <p className="text-7xl font-bold text-violet-100 tracking-tight select-none mb-2">
        404
      </p>
      <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
        Page Not Found
      </h1>
      <p className="text-gray-500 text-sm max-w-xs leading-relaxed mb-7">
        Looks like this page got lost on campus too. Let's get you back to something familiar.
      </p>

      <div className="flex gap-3 flex-wrap justify-center">
        <Link
          to="/"
          className="btn-primary text-sm font-semibold px-5 py-2.5 rounded-lg"
        >
          Back to Home
        </Link>
        <Link
          to="/post-item"
          className="btn-outline text-sm font-semibold px-5 py-2.5 rounded-lg"
        >
          Report an Item
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;