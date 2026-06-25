import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, getProductDetail, updateProduct } from '../api/product';
import PageLayout from '../components/PageLayout';

const defaultForm = {
  categoryId: 1,
  name: '',
  coverImage: '',
  summary: '',
  description: '',
  craftIntro: '',
  inheritorInfo: '',
  status: 'on_sale',
  basePrice: 0,
  skus: [{ skuCode: '', specName: '', price: 0, stock: 0 }],
  images: [{ imageUrl: '', sortOrder: 1 }],
};

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(defaultForm);
  const isCreate = !id || id === 'new';

  useEffect(() => {
    if (isCreate) return;
    getProductDetail(id).then(res => {
      setForm({
        ...res.data,
        skus: res.data.skus?.length ? res.data.skus : defaultForm.skus,
        images: res.data.images?.length ? res.data.images : defaultForm.images,
      });
    });
  }, [id, isCreate]);

  function updateField(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isCreate) {
      await createProduct(form);
    } else {
      await updateProduct(id, form);
    }
    alert('提交成功');
    navigate('/list');
  }

  return (
    <PageLayout title={isCreate ? '新增商品' : '编辑商品'}>
      <form className="card form-panel" onSubmit={handleSubmit}>
        <label>
          商品名称
          <input value={form.name} onChange={e => updateField('name', e.target.value)} />
        </label>
        <label>
          分类ID
          <input
            type="number"
            value={form.categoryId}
            onChange={e => updateField('categoryId', Number(e.target.value))}
          />
        </label>
        <label>
          封面图
          <input
            value={form.coverImage}
            onChange={e => updateField('coverImage', e.target.value)}
          />
        </label>
        <label>
          摘要
          <input value={form.summary} onChange={e => updateField('summary', e.target.value)} />
        </label>
        <label>
          详情描述
          <textarea
            value={form.description}
            onChange={e => updateField('description', e.target.value)}
          />
        </label>
        <label>
          工艺介绍
          <textarea
            value={form.craftIntro}
            onChange={e => updateField('craftIntro', e.target.value)}
          />
        </label>
        <label>
          传承人信息
          <textarea
            value={form.inheritorInfo}
            onChange={e => updateField('inheritorInfo', e.target.value)}
          />
        </label>
        <label>
          基础价格
          <input
            type="number"
            value={form.basePrice}
            onChange={e => updateField('basePrice', Number(e.target.value))}
          />
        </label>
        <button type="submit">提交保存</button>
      </form>
    </PageLayout>
  );
}
