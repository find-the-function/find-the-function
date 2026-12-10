  "use client";

  import { useEffect, useState } from 'react'; 
  import { usePathname, useRouter, useSearchParams } from 'next/navigation';

  const SearchBar: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') ?? '');

    useEffect(() => {
  const t = setTimeout(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) params.set('q', query.trim());
    else params.delete('q');
    router.replace(`${pathname}?${params.toString()}`);
  }, 100);

  return () => clearTimeout(t);
}, [query, pathname, router, searchParams]);

    return (
        <div className="row justify-content-center">
            <div className="search-container">
                <input
                    type="text"
                    className="form-control search-input"
                    placeholder="Search posts by title..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <>
                <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
                precedence="default"
                />
                <div className="search-icon">
                    <i className="fas fa-search"></i>
                </div>
                </>
            </div>
        </div>
    );
  }

export default SearchBar;