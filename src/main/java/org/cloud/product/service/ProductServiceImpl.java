package org.cloud.product.service;

import java.util.List;

import org.cloud.product.dto.ProductDto;
import org.cloud.product.mapper.ProductMapper;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

	private final ProductMapper productMapper;
	
	@Override
	public List<ProductDto> selectProduct() throws Exception {
		// TODO Auto-generated method stub
		return productMapper.selectProduct();
	}
	
	@Override
	public void insertProduct(ProductDto product) throws Exception {
		// TODO Auto-generated method stub
		productMapper.insertProduct(product);
	}
	
	@Override
	public void updateProduct(ProductDto product) throws Exception {
		// TODO Auto-generated method stub
		productMapper.updateProduct(product);
	}
	
	@Override
	public void deleteProduct(int num) throws Exception {
		// TODO Auto-generated method stub
		productMapper.deleteProduct(num);
	}
	
	@Override
	public ProductDto selectProductDetail(int num) throws Exception {
		// TODO Auto-generated method stub
		return productMapper.selectProductDetail(num);
	}
}
