package org.cloud.product.service;

import java.util.List;

import org.cloud.product.dto.ProductDto;

public interface ProductService {

	List<ProductDto> selectProduct()throws Exception;
	void insertProduct(ProductDto product)throws Exception;
	void updateProduct(ProductDto product)throws Exception;
	void deleteProduct(int num)throws Exception;
	ProductDto selectProductDetail(int num) throws Exception;
}
