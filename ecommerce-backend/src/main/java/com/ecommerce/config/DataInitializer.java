package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            List<Product> products = List.of(
                new Product("iPhone 15 Pro", "Latest Apple flagship with A17 Pro chip and titanium design", new BigDecimal("134900"), 50, "Electronics", "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400"),
                new Product("Samsung Galaxy S24", "Android flagship with AI features and stunning camera", new BigDecimal("79999"), 40, "Electronics", "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400"),
                new Product("MacBook Air M3", "Ultra-thin laptop with M3 chip and all-day battery", new BigDecimal("114900"), 25, "Electronics", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"),
                new Product("Sony WH-1000XM5", "Industry-leading noise cancelling wireless headphones", new BigDecimal("29990"), 60, "Electronics", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"),
                new Product("Nike Air Max 270", "Lifestyle shoe with large Air unit for all-day comfort", new BigDecimal("10795"), 100, "Fashion", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"),
                new Product("Levi's 501 Jeans", "Classic straight-fit jeans in authentic denim", new BigDecimal("4999"), 150, "Fashion", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400"),
                new Product("The Alchemist", "Paulo Coelho's masterpiece about following your dreams", new BigDecimal("299"), 200, "Books", "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"),
                new Product("Atomic Habits", "James Clear's guide to building good habits", new BigDecimal("399"), 175, "Books", "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400"),
                new Product("Instant Pot Duo 7-in-1", "Multi-use pressure cooker, slow cooker, rice cooker", new BigDecimal("7499"), 80, "Home & Kitchen", "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400"),
                new Product("Yoga Mat Premium", "Non-slip exercise mat with alignment lines", new BigDecimal("1299"), 120, "Sports", "https://images.unsplash.com/photo-1601925228503-af56c6f83cf1?w=400"),
                new Product("Adidas Ultraboost 23", "Running shoe with BOOST midsole technology", new BigDecimal("17999"), 90, "Sports", "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400"),
                new Product("Coffee Maker Deluxe", "12-cup programmable coffee maker with thermal carafe", new BigDecimal("5999"), 65, "Home & Kitchen", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400")
            );
            productRepository.saveAll(products);
            System.out.println("Sample data initialized with " + products.size() + " products.");
        }
    }
}
