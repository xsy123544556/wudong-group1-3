const { request } = require('../../utils/request');

Page({
  data: {
    id: '',
    address: '',
    quantity: 1,
  },

  onLoad(options) {
    this.setData({
      id: options.id,
    });
  },

  onAddressInput(e) {
    this.setData({
      address: e.detail.value,
    });
  },

  onQuantityChange(e) {
    this.setData({
      quantity: Number(e.detail.value) || 1,
    });
  },

  async submitAction() {
    await request(`/api/products/favorite/${this.data.id}`, 'POST', {}, true);
    wx.showToast({
      title: '操作成功',
      icon: 'success',
    });
  },
});
