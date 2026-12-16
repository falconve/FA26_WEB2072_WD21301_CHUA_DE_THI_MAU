<script setup>
import axios from 'axios'
import { ref } from 'vue'

const API = `http://localhost:3000/products`

// Khai báo 1 mảng trống để lưu lại danh sách sản phẩm lấy được từ API
let dsSanPham = ref([])

// Khai báo 1 hàm dùng để lấy dữ liệu từ API
let laySanPham = async () => {
  // Có được dữ liệu từ API
  let response = await axios.get(API)

  // lấy dữ liệu từ response
  dsSanPham.value = response.data
}

let xoaSP = async (idSanPham) => {
  // Hiển thị hộp thoại confirm hỏi người dùng có muốn xoá không
  if (confirm(`Bạn có muốn xoá sản phẩm không?`)) {
    // GỌI API với phương thức là delete
    axios.delete(`${API}/${idSanPham}`)
    // Hiện thị thông báo xoá thành công
    alert(`Xoá sản phẩm thành công`)
    // Làm mới lại bảng danh sách sản phẩm
    await laySanPham()
  }
}

// Tạo 1 biến để lưu lại kết sau khi tính tổng
let tongGiaTri = ref(0)

let tinhTongSP = () => {
  for (let i = 0; i < dsSanPham.value.length; i++) {
    tongGiaTri.value += dsSanPham.value[i].price * dsSanPham.value[i].quantity
  }
}

laySanPham()
</script>

<template>
  <div class="row">
    <div class="col-md-12">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Tên sản phẩm</th>
            <th scope="col">Giá tiền</th>
            <th scope="col">Số lượng</th>
            <th scope="col">Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sanPham in dsSanPham">
            <td>{{ sanPham.name }}</td>
            <td>{{ sanPham.price }}</td>
            <td>{{ sanPham.quantity }}</td>
            <td>
              <span v-if="sanPham.quantity > 0" class="text-success">Còn hàng</span>
              <span v-else class="text-danger">Hết hàng</span>
            </td>
            <td>
              <button class="btn btn-danger" @click="xoaSP(`${sanPham.id}`)">Xoá sản phẩm</button>
              <RouterLink class="btn btn-info mx-3" :to="`/sua-sp/${sanPham.id}`"
                >Sửa sản phẩm</RouterLink
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="col-md-12">
      <button class="btn btn-success" @click="tinhTongSP()">Tính tổng giá trị sản phẩm</button>
      <h3>Tổng giá trị sản phẩm: {{ tongGiaTri }}</h3>
    </div>
  </div>
</template>

<style scoped></style>
