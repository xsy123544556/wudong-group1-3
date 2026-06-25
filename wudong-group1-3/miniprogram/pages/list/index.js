const { request } = require('../../utils/request');

Page({
  data: {
    loading: true,
    keyword: '',
    list: [],
  },

  onLoad() {
    this.fetchList();
  },

  onKeywordInput(e) {
    this.setData({
      keyword: e.detail.value,
    });
  },

  onSearch() {
    this.fetchList();
  },

  async fetchList() {
    this.setData({ loading: true });
    try {
      const res = await request('/api/products/list', 'GET', {
        page: 1,
        pageSize: 20,
        keyword: this.data.keyword,
      });
      this.setData({
        list: res.data.list,
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  toDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/detail/index?id=${id}`,
    });
  },
});
