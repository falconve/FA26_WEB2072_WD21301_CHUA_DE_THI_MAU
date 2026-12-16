<script setup>
import axios from 'axios'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const API = `http://localhost:3000/products`
const router = useRouter()

// Lấy id từ đường dẫn
const route = useRoute()

// id ở trên đường dẫn
let idSanPham = route.params.id

// Khai báo 1 object sản phẩm
let product = ref({
  name: ``,
  price: 0,
  quantity: 0,
})

// Hàm lấy thông tin sản phẩm theo id

let laySanPhamTheoID = async () => {
  // Có được dữ liệu từ API
  let response = await axios.get(`${API}/${idSanPham}`)

  // lấy dữ liệu từ response
  product.value = response.data
}

laySanPhamTheoID()

let thongBaoLoi = ref(``)

let suaSP = async () => {
  // Validate tên sản phẩm
  if (product.value.name.trim() === ``) {
    thongBaoLoi.value = `Tên sản phẩm không được để trống`
    return
  }
  // Validate giá sản phẩm
  if (product.value.price === `` || product.value.price <= 0) {
    thongBaoLoi.value = `Giá sản phẩm phải lơn hơn 0`
    return
  }
  // Validate số lượng sản phẩm
  if (product.value.quantity === `` || product.value.quantity < 0) {
    thongBaoLoi.value = `Số lượng phải lớn hơn hoặc bằng 0`
    return
  }

  // GỌI API để thêm sản phẩm
  await axios.put(`${API}/${idSanPham}`, product.value)

  // Điều hướng người dùng khi thêm sản phẩm
  router.push(`/`)
}
</script>

<template>
  <div class="row">
    <div class="col-md-12">
      <div v-if="thongBaoLoi" class="alert alert-danger" role="alert">{{ thongBaoLoi }}</div>
      <div class="mb-3">
        <label for="ten-sp" class="form-label">Tên sản phẩm:</label>
        <input v-model="product.name" type="text" class="form-control" id="ten-sp" />
      </div>
      <div class="mb-3">
        <label for="gia-sp" class="form-label">Giá sản phẩm:</label>
        <input v-model="product.price" type="number" class="form-control" id="gia-sp" />
      </div>
      <div class="mb-3">
        <label for="so-luong-sp" class="form-label">Số lượng sản phẩm:</label>
        <input v-model="product.quantity" type="number" class="form-control" id="so-luong-sp" />
      </div>
      <div class="mb-3">
        <button class="btn btn-primary" @click="suaSP()">Sửa sản phẩm</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
