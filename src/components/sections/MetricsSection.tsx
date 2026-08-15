import { Container } from '../common/Container';
import { STATS_DATA } from '../../constants/stats';

export function MetricsSection() {
  return (
    <section className="py-16 bg-[#0E0C1B] text-white relative overflow-hidden">
      <Container size="lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 text-center sm:text-left">
          {STATS_DATA.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col justify-center ${idx !== 0 ? 'sm:pl-8 pt-4 sm:pt-0' : ''}`}
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight font-mono mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
