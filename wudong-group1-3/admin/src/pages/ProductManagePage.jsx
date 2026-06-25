import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  message,
} from 'antd';
import { useEffect, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  getProductDetail,
  getProductList,
  toggleProductStatus,
  updateProduct,
} from '../api/product';
import { clearToken } from '../utils/auth';

const emptyRecord = {
  categoryId: 1,
  name: '',
  coverImage: '',
  summary: '',
  description: '',
  craftIntro: '',
  inheritorInfo: '',
  basePrice: 0,
  status: 'on_sale',
  skus: [{ skuCode: 'SKU-001', specName: '默认规格', price: 0, stock: 0 }],
  images: [{ imageUrl: '', sortOrder: 1 }],
};

export default function ProductManagePage() {
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [visible, setVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();

  async function fetchList(searchKeyword = keyword) {
    setLoading(true);
    try {
      const res = await getProductList({
        page: 1,
        pageSize: 20,
        keyword: searchKeyword,
      });
      setDataSource(res.data.list);
      setKeyword(searchKeyword);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchList('');
  }, []);

  function openCreate() {
    setEditingId(null);
    form.setFieldsValue(emptyRecord);
    setVisible(true);
  }

  async function openEdit(id) {
    const res = await getProductDetail(id);
    setEditingId(id);
    form.setFieldsValue({
      ...emptyRecord,
      ...res.data,
    });
    setVisible(true);
  }

  async function handleSubmit() {
    const values = await form.validateFields();
    values.skus = values.skus?.length ? values.skus : emptyRecord.skus;
    values.images = values.images?.length ? values.images : emptyRecord.images;
    if (editingId) {
      await updateProduct(editingId, values);
      message.success('更新成功');
    } else {
      await createProduct(values);
      message.success('新增成功');
    }
    setVisible(false);
    fetchList();
  }

  async function handleDelete(id) {
    await deleteProduct(id);
    message.success('删除成功');
    fetchList();
  }

  async function handleToggle(checked, record) {
    await toggleProductStatus(record.id, checked ? 'on_sale' : 'off_sale');
    message.success('状态更新成功');
    fetchList();
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '商品名称', dataIndex: 'name' },
    { title: '价格', dataIndex: 'basePrice', render: value => `￥${Number(value).toFixed(2)}` },
    {
      title: '状态',
      dataIndex: 'status',
      render: value => (value === 'on_sale' ? <Tag color="green">在售</Tag> : <Tag color="default">下架</Tag>),
    },
    {
      title: '上下架',
      render: (_, record) => (
        <Switch checked={record.status === 'on_sale'} onChange={checked => handleToggle(checked, record)} />
      ),
    },
    {
      title: '操作',
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => openEdit(record.id)}>
            编辑
          </Button>
          <Popconfirm title="确认删除该商品吗？" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="搜索商品"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 240 }}
        />
        <Button onClick={() => fetchList(keyword)}>搜索</Button>
        <Button type="primary" onClick={openCreate}>
          新增商品
        </Button>
        <Button
          onClick={() => {
            clearToken();
            location.href = '/login';
          }}
        >
          退出登录
        </Button>
      </Space>

      <Table rowKey="id" loading={loading} columns={columns} dataSource={dataSource} pagination={{ pageSize: 10 }} />

      <Modal
        title={editingId ? '编辑商品' : '新增商品'}
        open={visible}
        onOk={handleSubmit}
        onCancel={() => setVisible(false)}
        width={760}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="商品名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="categoryId" label="分类ID" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '银饰', value: 1 },
                { label: '蜡染', value: 2 },
                { label: '刺绣', value: 3 },
              ]}
            />
          </Form.Item>
          <Form.Item name="coverImage" label="封面图地址" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="summary" label="摘要" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="商品描述" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="craftIntro" label="工艺介绍" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="inheritorInfo" label="传承人信息" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="basePrice" label="基础价格" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="status" label="商品状态" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '在售', value: 'on_sale' },
                { label: '下架', value: 'off_sale' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
