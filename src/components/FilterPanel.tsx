'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button, Card, CloseButton } from 'react-bootstrap';
import { Funnel } from 'react-bootstrap-icons';

type Props = {
  allCategories: string[];
  userInterests: string[];
  activeCategories: string[];
  activeFrom: string;
  activeTo: string;
  activeTimes: string[];
};

const TIMES = [
  { key: 'morning', label: 'Morning', hours: '5am – 12pm' },
  { key: 'afternoon', label: 'Afternoon', hours: '12pm – 5pm' },
  { key: 'evening', label: 'Evening', hours: '5pm – 12am' },
  { key: 'night', label: 'Late night', hours: '12am – 5am' },
];

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="d-flex flex-column gap-2 m-0">
    <div className="text-success fw-bold text-uppercase text-center small m-0 border-bottom border-success pb-1">
      {title}
    </div>
    {children}
  </div>
);

export default function FilterPanel({
  allCategories,
  userInterests,
  activeCategories,
  activeFrom,
  activeTo,
  activeTimes,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState<string[]>(activeCategories);
  const [from, setFrom] = useState(activeFrom);
  const [to, setTo] = useState(activeTo);
  const [times, setTimes] = useState<string[]>(activeTimes);

  const toggleOpen = () => {
    if (!show) {
      setSelected(activeCategories);
      setFrom(activeFrom);
      setTo(activeTo);
      setTimes(activeTimes);
    }
    setShow((s) => !s);
  };

  const toggle = (list: string[], v: string) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];

  const push = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === '') params.delete(k);
      else params.set(k, v);
    });
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
    setShow(false);
  };

  const apply = () =>
    push({
      categories: selected.length ? selected.join(',') : 'all',
      from,
      to,
      times: times.join(','),
    });
  const viewAll = () =>
    push({ categories: 'all', from: null, to: null, times: null });
  const reset = () =>
    push({ categories: null, from: null, to: null, times: null });

  return (
    <>
      <Button className="filter-button" variant="success" onClick={toggleOpen}>
        <Funnel />
        <span>Filter</span>
      </Button>

      {show && (
        <Card
          className="shadow border-success"
          style={{
            position: 'fixed',
            right: '1.5rem',
            bottom: '5rem',
            width: 370,
            maxWidth: 'calc(100vw - 3rem)',
            maxHeight: '75vh',
            overflowY: 'auto',
            zIndex: 1050,
          }}
        >
          <Card.Header 
            className="bg-success text-white position-relative text-center"
            style={{ padding: '0.4rem 0.75rem', minHeight: 0, height: 'auto' }}
          >
            <strong style={{ margin: 0, lineHeight: 1}}>Filter events</strong>
            <CloseButton 
              variant="white" 
              style={{ 
                position: 'absolute',
                right: '0.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                margin: 0,
                padding: '0.25rem',
              }}
              onClick={() => setShow(false)} 
            />
          </Card.Header>

          <Card.Body className="bg-success-subtle d-flex flex-column">
            <Section title="Categories">
              <div className="d-flex flex-wrap justify-content-center gap-1 m-0">
                {allCategories.map((c) => (
                  <Button
                    key={c}
                    size="sm"
                    className="m-0"
                    variant={
                      selected.includes(c) ? 'success' : 'outline-success'
                    }
                    onClick={() => setSelected((p) => toggle(p, c))}
                  >
                    {c}
                    {userInterests.includes(c) && ' ★'}
                  </Button>
                ))}
              </div>
            </Section>

            <Section title="Date">
              <div
                className="m-0"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.5rem',
                }}
              >
                <div className="d-flex flex-column gap-1 m-0">
                  <span className="small fw-semibold m-0">From</span>
                  <input
                    type="date"
                    className="form-control m-0"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </div>
                <div className="d-flex flex-column gap-1 m-0">
                  <span className="small fw-semibold m-0">To</span>
                  <input
                    type="date"
                    className="form-control m-0"
                    value={to}
                    min={from || undefined}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </div>
              </div>
            </Section>

            <Section title="Time of day">
              <div
                className="m-0"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.5rem',
                }}
              >
                {TIMES.map((t) => (
                  <Button
                    key={t.key}
                    size="sm"
                    className="m-0 text-center"
                    style={{ lineHeight: 1.2 }}
                    variant={
                      times.includes(t.key) ? 'success' : 'outline-success'
                    }
                    onClick={() => setTimes((p) => toggle(p, t.key))}
                  >
                    <div className="fw-semibold m-0">{t.label}</div>
                    <div className="m-0" style={{ fontSize: '0.7rem' }}>
                      {t.hours}
                    </div>
                  </Button>
                ))}
              </div>
            </Section>
          </Card.Body>

          <Card.Footer className="d-flex justify-content-center gap-2 py-2">
            <Button size="sm" className="m-0" variant="success" onClick={apply}>
              Apply
            </Button>
            <Button
              size="sm"
              className="m-0"
              variant="outline-success"
              onClick={viewAll}
            >
              View all
            </Button>
            <Button
              size="sm"
              className="m-0"
              variant="outline-secondary"
              onClick={reset}
            >
              Reset
            </Button>
          </Card.Footer>
        </Card>
      )}
    </>
  );
}
