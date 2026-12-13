  "use client";

  import React, { useState, useTransition, useRef } from 'react';
  import { usePathname, useRouter, useSearchParams } from 'next/navigation';

  const SearchBar: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') ?? '');
    const [isPending, startTransition] = useTransition();
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const handleChange = (value: string) => {
      setQuery(value);
      clearTimeout(timer.current);

      timer.current = setTimeout(() => {
        const params = new URLSearchParams(window.location.search);
        const next = value.trim();
        if (next) {
          params.set('q', next);
        } else {
          params.delete('q');
        }
        const qs = params.toString();
        startTransition(() => {
          router.replace(`${pathname}${qs ? `?${qs}` : ''}`);
        });
      }, 300);
    };

    return (
        <div className="row justify-content-center me-2">
            <div className="search-container">
                <input
                    type="text"
                    className="form-control search-input"
                    placeholder="Search posts by title..."
                    value={query}
                    onChange={(e) => handleChange(e.target.value)}
                    style={{ opacity: isPending ? 0.5 : 1 }}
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
