import { Link } from 'react-router-dom';

const TypeBadge = ({ type }) => (
  <span
    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-md uppercase tracking-wider ${
      type === 'lost'
        ? 'bg-red-50 text-red-700 border border-red-200/80'
        : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
    }`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${type === 'lost' ? 'bg-red-500' : 'bg-emerald-500'}`} />
    {type}
  </span>
);

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md ${
      status === 'resolved'
        ? 'bg-gray-100 text-gray-600'
        : 'bg-violet-50 text-violet-700'
    }`}
  >
    {status === 'resolved' ? 'Resolved' : 'Active'}
  </span>
);

const ItemCard = ({ item, index = 0 }) => {
  return (
    <Link
      to={`/items/${item._id}`}
      className="bg-white rounded-xl border border-gray-200 card-hover overflow-hidden animate-fade-up group flex flex-col"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Image */}
      <div className="h-44 bg-gray-100 overflow-hidden relative border-b border-gray-100">
        {item.imageURL && item.imageURL !== '' ? (
          <img
            src={item.imageURL}
            alt={item.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-1.5 bg-gray-50">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400">No photo attached</span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <TypeBadge type={item.type} />
        </div>
        {item.isDemo && (
          <div className="absolute top-3 right-3">
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/90 text-gray-600 border border-gray-200/80 backdrop-blur-xs">
              Demo listing
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-semibold text-gray-900 text-[15px] leading-snug line-clamp-1 group-hover:text-violet-700 transition-colors">
            {item.title}
          </h3>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4 flex-1">
          {item.description}
        </p>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 gap-2">
          <span className="flex items-center gap-1 truncate">
            <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{item.location}</span>
          </span>
          <span className="tabular-nums shrink-0 text-gray-400">
            {item.date ? new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}
          </span>
        </div>

        <div className="flex items-center justify-between mt-2.5">
          <div className="flex items-center gap-2">
            <StatusBadge status={item.status} />
            <span className="text-xs text-gray-400 font-medium">{item.category}</span>
          </div>
          <span className="text-xs font-semibold text-violet-700 group-hover:translate-x-0.5 transition-transform">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
