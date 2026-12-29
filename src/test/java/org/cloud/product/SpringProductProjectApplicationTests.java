package org.cloud.product;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

// CI와 로컬 테스트는 개발용 MySQL 대신 독립된 메모리 DB로 실행한다.
@SpringBootTest(properties = {
    "spring.datasource.hikari.driver-class-name=org.h2.Driver",
    "spring.datasource.hikari.jdbc-url=jdbc:h2:mem:context_test;MODE=MySQL",
    "spring.datasource.hikari.username=sa",
    "spring.datasource.hikari.password="
})
class SpringProductProjectApplicationTests {

	@Test
	void contextLoads() {
	}

}
