const BASE_URL = 'http://localhost:3000';

function request(url, method = 'GET', data = {}, needAuth = false) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: needAuth
        ? {
            Authorization: `Bearer ${wx.getStorageSync('token') || 'mock-mini-token'}`,
          }
        : {},
      success: res => {
        if (res.data.code === 200) {
          resolve(res.data);
          return;
        }
        reject(res.data);
      },
      fail: err => reject(err),
    });
  });
}

module.exports = {
  request,
};
