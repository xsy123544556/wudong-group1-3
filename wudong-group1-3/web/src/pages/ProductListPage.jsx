import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProductList } from '../api/product';
import PageLayout from '../components/PageLayout';

export default function ProductListPage() {
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [list, setList] = useState([]);

  async function fetchList(currentKeyword = '') {
    setLoading(true);
    try {
      const res = await getProductList({
        page: 1,
        pageSize: 12,
        keyword: currentKeyword,
      });
      setList(res.data.list);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <PageLayout title="衣·非遗商品列表">
      <section className="card toolbar">
        <input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="搜索银饰、蜡染、刺绣商品"
        />
        <button onClick={() => fetchList(keyword)}>搜索</button>
      </section>

      {loading ? <div className="card empty">loading...</div> : null}

      {!loading && list.length === 0 ? (
        <div className="card empty">暂无商品数据</div>
      ) : null}

      <section className="grid">
        {list.map(item => (
          <article className="card product-card" key={item.id}>
            <img src={item.coverImage} alt={item.name} />
            <div className="product-content">
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <div className="meta-row">
                <span>￥{Number(item.basePrice).toFixed(2)}</span>
                <span>{item.soldOut ? '售罄' : '在售'}</span>
              </div>
              <div className="action-row">
                <Link to={`/detail/${item.id}`}>查看详情</Link>
                <Link to={`/edit/${item.id}`}>编辑</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </PageLayout>
  );
}
