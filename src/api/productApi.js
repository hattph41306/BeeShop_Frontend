import axios from "./axios"

export const getProducts = () => {
  return axios.get("/api/admin/san-pham")
}

export const getProductDetail = (id) => {
  return axios.get(`/api/admin/product-detail?id=${id}`)
}

export const deleteProduct = (id) => {
  return axios.delete(`${API}/product-detail/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
}

export const createProduct = (productData) => {
  return axios.post(`${API}/san-pham`, productData, {
    headers: { Authorization: `Bearer ${token}` }
  })
}
