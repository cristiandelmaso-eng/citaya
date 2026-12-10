package com.citaya;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class CitayaApplicationTests {

    @Test
    void contextLoads() {
        // Verifica que la app arranca (con H2 en lugar de MySQL)
    }
}
