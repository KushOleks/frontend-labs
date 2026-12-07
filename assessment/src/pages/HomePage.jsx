import { Link } from 'react-router';

export default function HomePage() {
  return (
    <section className="panel">
      <div className="panel-body">
        <h2 className="card-title">Керування й статистика</h2>
        <p className="max-w-xl text-base-content/80">
          Увійди, щоб вибрати сигнал вручну або запустити цикл. Збережений у Google Sheets сигнал відновиться після перезавантаження.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link className="btn btn-primary" to="/traffic-light">До світлофора</Link>
          <Link className="btn btn-outline" to="/stats">Статистика</Link>
          <Link className="btn btn-ghost" to="/status">Поточний стан</Link>
        </div>
      </div>
    </section>
  );
}
