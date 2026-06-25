export function success(data: unknown, message = 'success') {
  return {
    code: 200,
    message,
    data,
  };
}

export function fail(message = '参数错误', code = 400) {
  return {
    code,
    message,
    data: null,
  };
}
