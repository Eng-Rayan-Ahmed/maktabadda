import api from "./axios.js";

export const buildListParams = ({ page = 1, limit = 10, keyword, fields, populate, sort, query }) => {
  const params = {};
  const options = { page, limit };
  if (sort) options.sort = sort;
  if (populate) options.populate = populate;
  params.options = JSON.stringify(options);
  if (keyword && fields?.length) {
    params.search = JSON.stringify({ keyword, fields });
  }
  if (query) {
    params.query = JSON.stringify(query);
  }
  return params;
};

export const listResource = (endpoint, params) => api.get(`/${endpoint}`, { params });
export const getResource = (endpoint, id) => api.get(`/${endpoint}/${id}`);
export const createResource = (endpoint, body) => api.post(`/${endpoint}`, body);
export const updateResource = (endpoint, id, body) => api.patch(`/${endpoint}/${id}`, body);
export const deleteResource = (endpoint, id) => api.delete(`/${endpoint}/${id}`);

export const listAll = (endpoint, populate) =>
  api.get(`/${endpoint}`, { params: { options: JSON.stringify({ limit: 1000, populate }) } });
