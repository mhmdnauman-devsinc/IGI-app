import {base_url, general_backend_base_url} from './config';
import {
  dataToQueryParameter,
  getConfigs,
  getMessage,
  handleResponse,
  performNetworkRequest,
} from './APIHelpers';
const buildUrl = (base, endpoint, queryParams) => {
  const normalizedBase = base?.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedEndpoint = endpoint
    ? endpoint.startsWith('/')
      ? endpoint.slice(1)
      : endpoint
    : '';
  return (
    normalizedBase +
    (normalizedEndpoint ? `/${normalizedEndpoint}` : '') +
    dataToQueryParameter(queryParams)
  );
};

const request = async (
  method,
  base,
  endpoint,
  body,
  formData = true,
  queryParams,
) => {
  const url = buildUrl(base, endpoint, queryParams);
  const configs = getConfigs(method, body, formData);
  try {
    const networkResult = await performNetworkRequest(url, configs);
    const result = await handleResponse(networkResult);
    return Promise.resolve(result);
  } catch (e) {
    const message = getMessage(e);
    return Promise.reject(message);
  }
};

export const post = async (endpoint, body, formData, queryParams) =>
  request('POST', base_url, endpoint, body, formData, queryParams);

export const get = async (endpoint, queryParams) =>
  request('GET', base_url, endpoint, undefined, undefined, queryParams);

export const put = async (endpoint, body, formData, queryParams) =>
  request('PUT', base_url, endpoint, body, formData, queryParams);

export const deleteRequest = async (endpoint, queryParams) =>
  request('DELETE', base_url, endpoint, undefined, undefined, queryParams);

export const generalPost = async (endpoint, body, formData, queryParams) =>
  request(
    'POST',
    general_backend_base_url,
    endpoint,
    body,
    formData,
    queryParams,
  );

export const generalGet = async (endpoint, queryParams) =>
  request(
    'GET',
    general_backend_base_url,
    endpoint,
    undefined,
    false,
    queryParams,
  );

export const generalPatch = async (endpoint, body, formData, queryParams) =>
  request(
    'PATCH',
    general_backend_base_url,
    endpoint,
    body,
    formData,
    queryParams,
  );

export const postWithToken = async (endpoint, body, formData, queryParams, token) => {
  const url = buildUrl(base_url, endpoint, queryParams);
  const configs = getConfigs('POST', body, formData);
  console.log('postWithToken - Received token:', token);
  if (token) {
    configs.headers['Authorization'] = 'Bearer ' + token;
    console.log('postWithToken - Added Authorization header:', configs.headers['Authorization']);
  } else {
    console.log('postWithToken - No token provided');
  }
  console.log('postWithToken - Final headers:', configs.headers);
  try {
    const networkResult = await performNetworkRequest(url, configs);
    const result = await handleResponse(networkResult);
    return Promise.resolve(result);
  } catch (e) {
    const message = getMessage(e);
    return Promise.reject(message);
  }
};

export default {
  post,
  get,
  put,
  delete: deleteRequest,
  generalPost,
  generalGet,
  generalPatch,
};
