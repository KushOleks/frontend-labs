import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="panel">
      <div className="panel-body items-start">
        <h2 className="card-title">Сторінку не знайдено</h2>
        <Link className="btn btn-primary" to="/traffic-light">До світлофора</Link>
      </div>
    </section>
  );
}
