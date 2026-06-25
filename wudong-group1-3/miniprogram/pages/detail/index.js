const { request } = require('../../utils/request');

Page({
  data: {
    id: '',
    detail: null,
    loading: true,
  },

  onLoad(options) {
    this.setData({ id: options.id });
    this.fetchDetail();
  },

  async fetchDetail() {
    this.setData({ loading: true });
    try {
      const res = await request(`/api/products/detail/${this.data.id}`);
      this.setData({
        detail: res.data,
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  toAction() {
    wx.navigateTo({
      url: `/pages/action/index?id=${this.data.id}`,
    });
  },
});
