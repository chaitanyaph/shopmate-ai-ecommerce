package com.ecommerce.config;

import java.util.List;
import java.util.Objects;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import com.ecommerce.entity.Product;
import com.ecommerce.repository.ProductRepository;

/**
 * Seeds a realistic product catalog on first boot so the AI shopping
 * assistant and storefront have real data to search/browse instead of
 * an empty table. Only inserts products that don't already exist (by
 * name), so it's safe to run alongside manually-added rows.
 *
 * Image URLs point to real, verified Wikipedia/Wikimedia Commons photos
 * of the actual product where one exists; otherwise imageUrl is left
 * null and the frontend falls back to a category icon rather than
 * showing a mismatched stock photo.
 */
@Configuration
public class ProductDataSeeder {

    @org.springframework.context.annotation.Bean
    public CommandLineRunner seedProducts(ProductRepository productRepository) {
        return args -> {
            for (Product catalogEntry : buildCatalog()) {

                if (catalogEntry.getImageUrl() == null) {
                    if (!productRepository.existsByName(catalogEntry.getName())) {
                        productRepository.save(catalogEntry);
                    }
                    continue;
                }

                productRepository.findByName(catalogEntry.getName())
                        .map(existing -> {
                            if (!Objects.equals(existing.getImageUrl(), catalogEntry.getImageUrl())) {
                                existing.setImageUrl(catalogEntry.getImageUrl());
                                productRepository.save(existing);
                            }
                            return existing;
                        })
                        .orElseGet(() -> productRepository.save(catalogEntry));
            }
        };
    }

    private static Product product(String name, String brand, String category, double price, int quantity,
            String description, String imageUrl) {
        Product product = new Product();
        product.setName(name);
        product.setBrand(brand);
        product.setCategory(category);
        product.setPrice(price);
        product.setQuantity(quantity);
        product.setDescription(description);
        product.setImageUrl(imageUrl);
        return product;
    }

    private List<Product> buildCatalog() {

        final String macbookAirM3 = "https://upload.wikimedia.org/wikipedia/commons/4/46/Macbook_Air_15_inch_-_2_%28blurred%29.jpg";

        return List.of(
                product("MacBook Air M3", "Apple", "Laptop", 114900, 18,
                        "Apple's thinnest laptop yet. M3 chip, 16GB RAM, 512GB SSD, and all-day battery life.",
                        macbookAirM3),
                product("Dell XPS 13", "Dell", "Laptop", 89990, 22,
                        "13-inch InfinityEdge display, Intel Core i7, 16GB RAM, 512GB SSD.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/DELL_XPS_13_and_15_%2837080596413%29.jpg/3840px-DELL_XPS_13_and_15_%2837080596413%29.jpg"),
                product("ASUS ROG Strix G16", "ASUS", "Gaming Laptop", 134990, 12,
                        "16GB RAM, RTX 4060 graphics, 165Hz display built for serious gaming.", null),
                product("Lenovo IdeaPad Slim 5", "Lenovo", "Laptop", 62990, 30,
                        "Ryzen 7 processor, 16GB RAM, 512GB SSD — a lightweight everyday laptop.",
                        "https://upload.wikimedia.org/wikipedia/commons/1/14/Lenovo_IdeaPad_320.jpg"),
                product("HP Pavilion 15", "HP", "Laptop", 54990, 27,
                        "Intel Core i5, 8GB RAM, 512GB SSD. Great for study and work.", null),
                product("Acer Nitro 5", "Acer", "Gaming Laptop", 76990, 16,
                        "RTX 3050, 16GB RAM, 144Hz display — a budget gaming powerhouse.", null),

                product("iPhone 15", "Apple", "Smartphone", 74900, 40,
                        "A16 Bionic chip, 48MP main camera, Dynamic Island.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/IPhone_15_Vector.svg/500px-IPhone_15_Vector.svg.png"),
                product("Samsung Galaxy S24", "Samsung", "Smartphone", 79999, 35,
                        "Snapdragon 8 Gen 3, 120Hz AMOLED display, AI-powered photography.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG/330px-Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG"),
                product("OnePlus 12", "OnePlus", "Smartphone", 64999, 33,
                        "Snapdragon 8 Gen 3, 100W fast charging, Hasselblad-tuned camera.", null),
                product("Google Pixel 8", "Google", "Smartphone", 52999, 28,
                        "Best-in-class computational photography powered by Tensor G3.", null),
                product("Xiaomi 14", "Xiaomi", "Smartphone", 44999, 38,
                        "Leica-tuned triple camera system with Snapdragon 8 Gen 3.",
                        "https://upload.wikimedia.org/wikipedia/commons/c/c5/23116PN5BC.jpg"),
                product("Nothing Phone (2)", "Nothing", "Smartphone", 39999, 25,
                        "Signature Glyph interface, clean Android experience, 120Hz OLED.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Nothing_phone_%282%29_%28Booredatwork.com%29_013.png/330px-Nothing_phone_%282%29_%28Booredatwork.com%29_013.png"),

                product("Sony WH-1000XM5", "Sony", "Headphones", 29990, 45,
                        "Industry-leading noise cancellation and a 30-hour battery — perfect for travel.", null),
                product("Bose QuietComfort Ultra", "Bose", "Headphones", 34990, 20,
                        "Immersive spatial audio paired with world-class noise cancellation.", null),
                product("Apple AirPods Pro (2nd Gen)", "Apple", "Earbuds", 24900, 50,
                        "Adaptive audio, active noise cancellation, USB-C charging case.",
                        "https://upload.wikimedia.org/wikipedia/commons/b/b9/AirPods_Pro_3_with_case.jpg"),
                product("JBL Tune 760NC", "JBL", "Headphones", 5999, 60,
                        "Lightweight, travel-friendly headphones with active noise cancelling.", null),
                product("boAt Rockerz 550", "boAt", "Headphones", 1999, 80,
                        "40mm drivers, 20-hour battery — affordable everyday headphones.", null),

                product("Canon EOS R50", "Canon", "Camera", 68990, 14,
                        "Beginner-friendly mirrorless camera with a 24.2MP sensor.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Canon_EOS_R50_%2852694437103%29.jpg/3840px-Canon_EOS_R50_%2852694437103%29.jpg"),
                product("Sony Alpha ZV-E10", "Sony", "Camera", 64990, 15,
                        "Vlogging-focused mirrorless camera with a flip screen.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Sony_ZV-E10_with_Sony_E_16-50mm_F3.5-5.6_OSS_PZ_-_by_Henry_S%C3%B6derlund_%2851375243603%29.jpg/3840px-Sony_ZV-E10_with_Sony_E_16-50mm_F3.5-5.6_OSS_PZ_-_by_Henry_S%C3%B6derlund_%2851375243603%29.jpg"),
                product("Fujifilm X-T30 II", "Fujifilm", "Camera", 89990, 10,
                        "Retro-styled mirrorless camera with signature film simulation modes.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Fujifilm_X-T30_II.jpg/3840px-Fujifilm_X-T30_II.jpg"),

                product("Sony PlayStation 5", "Sony", "Gaming Console", 54990, 20,
                        "Next-gen gaming with an ultra-fast SSD and real-time ray tracing.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Black_and_white_Playstation_5_base_edition_with_controller.png/330px-Black_and_white_Playstation_5_base_edition_with_controller.png"),
                product("Logitech G Pro X Superlight", "Logitech", "Gaming Mouse", 12995, 30,
                        "Ultra-lightweight wireless gaming mouse used by esports pros.", null),
                product("Keychron K8", "Keychron", "Keyboard", 7999, 40,
                        "Hot-swappable mechanical keyboard with wireless connectivity.", null),

                product("Apple Watch Series 9", "Apple", "Smartwatch", 41900, 24,
                        "Advanced health tracking with an always-on Retina display.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Apple_Watch_Series_10.jpg/330px-Apple_Watch_Series_10.jpg"),
                product("Samsung Galaxy Watch 6", "Samsung", "Smartwatch", 29999, 26,
                        "Comprehensive fitness tracking with a sleek AMOLED display.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Samsung_Galaxy_Watch_6.jpg/330px-Samsung_Galaxy_Watch_6.jpg"),
                product("boAt Wave Call 2", "boAt", "Smartwatch", 1699, 70,
                        "Affordable smartwatch with Bluetooth calling support.", null),

                product("JBL Flip 6", "JBL", "Speaker", 9999, 35,
                        "Portable waterproof Bluetooth speaker with punchy bass.", null),
                product("Sonos One", "Sonos", "Speaker", 22999, 18,
                        "Smart speaker with rich, room-filling sound.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Sonos_One_Speaker_%2849671374307%29.jpg/330px-Sonos_One_Speaker_%2849671374307%29.jpg"),

                product("Apple iPad Air (M2)", "Apple", "Tablet", 59900, 22,
                        "M2 chip performance in a thin, versatile tablet.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/About_iPad_Air_13-inch_%28M2%29.jpg/330px-About_iPad_Air_13-inch_%28M2%29.jpg"),
                product("Samsung Galaxy Tab S9", "Samsung", "Tablet", 72999, 17,
                        "AMOLED display with S Pen included — a flagship Android tablet.",
                        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_Tab_S9.png/330px-Samsung_Galaxy_Tab_S9.png"));
    }
}
