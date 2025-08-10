// src/components/ProductGrid.js

import React, { useState } from 'react';

// DỮ LIỆU CHO NHÓM SẢN PHẨM 1: LAPTOP VĂN PHÒNG
const officeProductsData = [
  {
    id: 1,
    title: 'LAPTOP ASUS EXPERTBOOK P1503CVA-I516-50W (INTEL CORE I5)',
    imageUrl: 'https://npcshop.vn/media/product/4675-45403_vivobook_a515_silver_bh_s1_ha1.jpg',
    discount: -3,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/ASUS_Logo.svg/1280px-ASUS_Logo.svg.png',
    originalPrice: '15.990.000 đ',
    discountedPrice: '15.590.000 đ',
  },
  {
    id: 2,
    title: 'LAPTOP LENOVO IDEAPAD 3 15IAU7 (INTEL CORE I3-1215U)',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH8Thk7u3pIG9q-20eWyGAZBY4yBynwpMbzg&s',
    discount: -15,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Lenovo_Global_Corporate_Logo.png',
    originalPrice: '11.890.000 đ',
    discountedPrice: '9.990.000 đ',
  },
  {
    id: 3,
    title: 'LAPTOP DELL VOSTRO 3520 (CORE I5-1235U/8GB/512GB)',
    imageUrl: 'https://maytinhcdc.vn/media/product/7190_dell_3430__04_.jpg',
    discount: -5,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Dell_Logo.png',
    originalPrice: '16.990.000 đ',
    discountedPrice: '16.090.000 đ',
  },
  {
    id: 4,
    title: 'MACBOOK AIR 13 INCH M2 2022 (8-CORE/8GB/256GB)',
    imageUrl: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_2__9_14.png',
    discount: -10,
    brandLogoUrl: 'https://wallpapers.com/images/hd/mac-book-air-logo-uh8mmbtdv3oqt0eu.jpg',
    originalPrice: '28.990.000 đ',
    discountedPrice: '25.990.000 đ',
  },
  {
    id: 5,
    title: 'LAPTOP ACER ASPIRE 3 A315-58-52SP (CORE I5-1135G7)',
    imageUrl: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-aspire-3-a314-42p-r3b3_1_.png',
    discount: -8,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Acer_Logo.svg/2560px-Acer_Logo.svg.png',
    originalPrice: '14.290.000 đ',
    discountedPrice: '13.190.000 đ',
  },
];

// DỮ LIỆU CHO NHÓM SẢN PHẨM 2: ĐIỆN THOẠI
const gamingProductsData = [
  {
    id: 8,
    title: 'Iphone 16 pro max',
    imageUrl: 'https://cdn.tgdd.vn/Products/Images/42/329151/iphone-16-pro-max-titan-trang-thumbtgdd-600x600.png',
    discount: -5,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    originalPrice: '41.990.000 đ',
    discountedPrice: '39.990.000 đ',
  },
  {
    id: 9,
    title: 'Samsung Galaxy Fold',
    imageUrl: 'https://www.connecteddevices.co.za/cdn/shop/products/1091007805-samsung-galaxy-z-fold2-5g-256gb-mystic-black-1_1f408d1f-d5cf-4cc7-a9b5-90e20a769c1e_547x547.jpg?v=1634825492',
    discount: -9,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg',
    originalPrice: '32.990.000 đ',
    discountedPrice: '29.990.000 đ',
  },
  {
    id: 10,
    title: 'SAMSUNG GALAXY S25 Ultra',
    imageUrl: 'https://cuahangsamsung.vn/filemanager/userfiles/hinh-san-pham/s25-ul/sm-s938_galaxys25ultra_front_titaniumgray_241107.png',
    discount: -7,
    brandLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg',
    originalPrice: '23.490.000 đ',
    discountedPrice: '21.990.000 đ',
  },
];

const ProductGrid = () => {
  // State cho modal chi tiết sản phẩm
  const [selectedProduct, setSelectedProduct] = useState(null);
  // State cho modal thanh toán
  const [isPaymentModalVisible, setPaymentModalVisible] = useState(false);
  const [productForPayment, setProductForPayment] = useState(null);
  // State cho thông báo "Thêm vào giỏ hàng"
  const [isCartPopupVisible, setCartPopupVisible] = useState(false);

  // Mở modal chi tiết sản phẩm
  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  // Đóng modal chi tiết sản phẩm
  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // Xử lý khi nhấn nút "Mua ngay"
  const handleBuyNowClick = (product) => {
    setProductForPayment(product);
    setPaymentModalVisible(true);
  };

  // Đóng modal thanh toán
  const handleClosePaymentModal = () => {
    setPaymentModalVisible(false);
    setProductForPayment(null);
  };
  
  // Xử lý khi nhấn nút "Thêm vào giỏ hàng"
  const handleAddToCartClick = () => {
    setCartPopupVisible(true);
    // Tự động ẩn thông báo sau 3 giây
    setTimeout(() => {
      setCartPopupVisible(false);
    }, 3000);
  };

  return (
    <>
      {/* ===== KHU VỰC SẢN PHẨM THỨ NHẤT: MÁY TÍNH XÁCH TAY ===== */}
      <div className="product-section">
        <div className="category-bar">
          <h2 className="category-title">Máy tính xách tay</h2>
          <a href="#view-all-office" className="category-see-all">Xem tất cả &rarr;</a>
        </div>
        <div className="product-grid">
          {officeProductsData.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-image-container"
                onClick={() => handleProductClick(product)}
                style={{ cursor: 'pointer' }}
              >
                <img src={product.imageUrl} alt={product.title} className="product-image"/>
                <div className="discount-badge">{product.discount}%</div>
              </div>
              <div className="product-info">
                <img src={product.brandLogoUrl} alt={`${product.title} brand logo`} className="brand-logo"/>
                <h3 className="product-title">{product.title}</h3>
                <div className="price-container">
                  <del className="original-price">{product.originalPrice}</del>
                  <span className="discounted-price">{product.discountedPrice}</span>
                </div>
                <div className="product-actions">
                  <button className="btn-buy-now" onClick={() => handleBuyNowClick(product)}>Mua ngay</button>
                  <button className="btn-add-to-cart" onClick={handleAddToCartClick}>Thêm vào Giỏ hàng</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== KHU VỰC SẢN PHẨM THỨ HAI: ĐIỆN THOẠI DI ĐỘNG ===== */}
      <div className="product-section">
        <div className="category-bar">
          <h2 className="category-title">Điện thoại di động</h2>
          <a href="#view-all-gaming" className="category-see-all">Xem tất cả &rarr;</a>
        </div>
        <div className="product-grid">
          {gamingProductsData.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-image-container"
                onClick={() => handleProductClick(product)}
                style={{ cursor: 'pointer' }}
              >
                <img src={product.imageUrl} alt={product.title} className="product-image"/>
                <div className="discount-badge">{product.discount}%</div>
              </div>
              <div className="product-info">
                <img src={product.brandLogoUrl} alt={`${product.title} brand logo`} className="brand-logo"/>
                <h3 className="product-title">{product.title}</h3>
                <div className="price-container">
                  <del className="original-price">{product.originalPrice}</del>
                  <span className="discounted-price">{product.discountedPrice}</span>
                </div>
                <div className="product-actions">
                  <button className="btn-buy-now" onClick={() => handleBuyNowClick(product)}>Mua ngay</button>
                  <button className="btn-add-to-cart" onClick={handleAddToCartClick}>Thêm vào Giỏ hàng</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== MODAL HIỂN THỊ CHI TIẾT SẢN PHẨM ===== */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={handleCloseModal}>&times;</button>
            <div className="modal-product-layout">
              <div className="modal-image-container">
                <img src={selectedProduct.imageUrl} alt={selectedProduct.title} />
              </div>
              <div className="modal-info-container">
                <h2 className="modal-product-title">{selectedProduct.title}</h2>
                <img src={selectedProduct.brandLogoUrl} alt="Brand Logo" className="modal-brand-logo"/>
                <div className="modal-price-container">
                  <span className="modal-discounted-price">{selectedProduct.discountedPrice}</span>
                  <del className="modal-original-price">{selectedProduct.originalPrice}</del>
                  <span className="modal-discount-badge">Giảm {selectedProduct.discount}%</span>
                </div>
                <p>Đây là khu vực mô tả chi tiết về sản phẩm. Bạn có thể thêm các thông số kỹ thuật, đặc điểm nổi bật hoặc thông tin bảo hành ở đây để thu hút khách hàng.</p>
                <div className="product-actions">
                    <button className="btn-buy-now" onClick={() => handleBuyNowClick(selectedProduct)}>Mua ngay</button>
                    <button className="btn-add-to-cart" onClick={handleAddToCartClick}>Thêm vào Giỏ hàng</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL THANH TOÁN (HIỂN THỊ KHI NHẤN MUA NGAY) ===== */}
      {isPaymentModalVisible && productForPayment && (
        <div className="modal-overlay" onClick={handleClosePaymentModal}>
          <div className="modal-content payment-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={handleClosePaymentModal}>&times;</button>
            <h2 className="payment-modal-title">Thông Tin Thanh Toán</h2>
            <p className="payment-modal-product">Sản phẩm: <strong>{productForPayment.title}</strong></p>
            <p className="payment-modal-price">Tổng tiền: <strong>{productForPayment.discountedPrice}</strong></p>
            <div className="payment-details">
              <div className="payment-qr-code">
                <p><strong>Quét mã QR để thanh toán</strong></p>
                {/* Thay thế bằng ảnh QR Code của bạn */}
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" />
              </div>
              <div className="payment-bank-info">
                 <p><strong>Hoặc chuyển khoản tới:</strong></p>
                 <ul>
                   <li><strong>Ngân hàng:</strong> Techcombank</li>
                   <li><strong>Số tài khoản:</strong> 1903 1234 5678</li>
                   <li><strong>Chủ tài khoản:</strong> NGUYEN VAN A</li>
                   <li><strong>Nội dung:</strong>{`Thanh toan don hang ${productForPayment.id}`}</li>
                 </ul>
              </div>
            </div>
            <p className="payment-thank-you">Cảm ơn bạn đã mua hàng!</p>
          </div>
        </div>
      )}

      {/* ===== THÔNG BÁO POP-UP THÊM VÀO GIỎ HÀNG ===== */}
      {isCartPopupVisible && (
        <div className="cart-popup">
          <p>✔ Đã thêm sản phẩm vào giỏ hàng!</p>
        </div>
      )}
    </>
  );
};

export default ProductGrid;