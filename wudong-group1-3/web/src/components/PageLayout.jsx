import { Link } from 'react-router-dom';

export default function PageLayout({ title, children }) {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">乌东文旅平台</p>
          <h1>{title}</h1>
        </div>
        <nav className="nav-links">
          <Link to="/list">商品列表</Link>
          <Link to="/edit/new">新增商品</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
