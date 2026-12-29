package org.cloud.product.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.cloud.product.dto.ProductDto;

@Mapper
public interface ProductMapper {

	List<ProductDto> selectProduct()throws Exception;
	void insertProduct(ProductDto product)throws Exception;//상품등록
	void updateProduct(ProductDto product)throws Exception;
	void deleteProduct(int num)throws Exception;
	ProductDto selectProductDetail(int num) throws Exception;
}
