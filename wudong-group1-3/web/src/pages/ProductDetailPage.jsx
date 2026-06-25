import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { favoriteProduct, getProductDetail } from '../api/product';
import PageLayout from '../components/PageLayout';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      try {
        const res = await getProductDetail(id);
        setDetail(res.data);
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  async function handleFavorite() {
    await favoriteProduct(id);
    alert('收藏成功');
  }

  return (
    <PageLayout title="商品详情">
      {loading ? <div className="card empty">loading...</div> : null}
      {!loading && detail ? (
        <div className="detail-layout">
          <img className="detail-image" src={detail.coverImage} alt={detail.name} />
          <div className="card detail-panel">
            <h2>{detail.name}</h2>
            <p>{detail.summary}</p>
            <p>价格：￥{Number(detail.basePrice).toFixed(2)}</p>
            <p>工艺介绍：{detail.craftIntro}</p>
            <p>传承人信息：{detail.inheritorInfo}</p>
            <p>收藏人数：{detail.favoriteCount}</p>
            <div className="action-row">
              <button onClick={handleFavorite}>收藏商品</button>
              <button onClick={() => navigate(`/edit/${detail.id}`)}>编辑商品</button>
            </div>
          </div>
        </div>
      ) : null}
    </PageLayout>
  );
}
