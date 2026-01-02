import httpInstance from '@/utils/http'

/**
 * @description: 登录-用户名密码
 * @param {String} account - 用户名或手机号
 * @param {String} password - 密码
 * @return {*}
 */
export const loginAPI = ({ account, password }) => {
  return httpInstance({
    url: '/login',
    method: 'POST',
    data: {
      account,
      password
    }
  })
}