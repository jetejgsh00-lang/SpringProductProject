package org.cloud.product;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class SpringProductProjectApplication {
//
	public static void main(String[] args) {
		 System.setProperty("spring.devtools.restart.enabled", "false");
		SpringApplication.run(SpringProductProjectApplication.class, args);
	}

	@EventListener(ApplicationReadyEvent.class)
	public void openBrowser() {
		try {
			new ProcessBuilder(
					"rundll32",
					"url.dll,FileProtocolHandler",
					"http://localhost:5173"
					
					).start();
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
}
