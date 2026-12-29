package org.cloud.product.controller;

import java.util.List;
import org.cloud.product.dto.ProductDto;
import org.cloud.product.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import lombok.RequiredArgsConstructor;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class ProductApiRestController {

    private final ProductService productService;

    @GetMapping({"/product"})
    public List<ProductDto> openProductList() throws Exception {
        return productService.selectProduct();
    }

    @PostMapping({"/product", "/product/write"})
    public void insertProduct(@RequestBody ProductDto product) throws Exception {
        productService.insertProduct(product);
    }

    @PutMapping("/product/{num}")
    public void updateProduct(@PathVariable("num") int num,
            @RequestBody ProductDto product) throws Exception {
        product.setNum(num);
        productService.updateProduct(product);
    }
    //디테일에서 수정 한걸 업데이트로 보내고 그냥 리스트에 결과만 보여주면 되니까 void

    @DeleteMapping("/product/{num}")
    public void deleteProduct(@PathVariable("num") int num) throws Exception {
        productService.deleteProduct(num);
    }
    @GetMapping("/product/{num}")
    public ProductDto selectProductDetail(@PathVariable("num") int num) throws Exception {
		return productService.selectProductDetail(num);
	}
}