-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: food_ordering_db
-- ------------------------------------------------------
-- Server version	9.7.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ '310c565e-47e4-11f1-a050-504a85bd257e:1-103';

--
-- Table structure for table `food_items`
--

DROP TABLE IF EXISTS `food_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `food_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `description` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `price` double NOT NULL,
  `status` enum('AVAILABLE','OUT_OF_STOCK') NOT NULL,
  `category_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKo8kdgi0mj48avtof8r60nr3mj` (`category_id`),
  CONSTRAINT `FKo8kdgi0mj48avtof8r60nr3mj` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `food_items`
--

LOCK TABLES `food_items` WRITE;
/*!40000 ALTER TABLE `food_items` DISABLE KEYS */;
INSERT INTO `food_items` VALUES (1,'Juicy beef patty with lettuce, tomato and cheese','https://images.unsplash.com/photo-1549611016-3a70d82b5040?q=80&w=1130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Classic Beef Burger',850,'AVAILABLE',1),(2,'Crispy chicken with spicy mayo sauce','https://images.unsplash.com/photo-1606755962773-d324e0a13086?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Spicy Chicken Burger',750,'AVAILABLE',1),(3,'Double beef patty with caramelized onions','https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Double Smash Burger',1100,'AVAILABLE',1),(4,'Classic tomato, mozzarella and basil','https://images.unsplash.com/photo-1574071318508-1cdbab80d002?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Margherita Pizza',1200,'AVAILABLE',2),(5,'Smoky BBQ sauce with grilled chicken','https://images.unsplash.com/photo-1655471264223-b07ce84d521c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','BBQ Chicken Pizza',1400,'AVAILABLE',2),(6,'Classic pepperoni with extra cheese','https://media.istockphoto.com/id/938742222/photo/cheesy-pepperoni-pizza.webp?a=1&b=1&s=612x612&w=0&k=20&c=Y_A9zcMlkA1A4q3yer6P2ZrRlek8il9-P0uxQUY6WSA=','Pepperoni Pizza',2200,'AVAILABLE',2),(7,'Wok-fried rice with chicken and vegetables','https://images.unsplash.com/photo-1623689045624-997891833bf7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Chicken Fried Rice',990,'AVAILABLE',3),(8,'Classic fried rice with egg and spring onion','https://media.istockphoto.com/id/507155407/photo/healthy-homemade-fried-rice.webp?a=1&b=1&s=612x612&w=0&k=20&c=EO0TL-Mvd5IPskYGaEw5hVxx6qO4GphlpM-LuNImup0=','Egg Fried Rice',890,'AVAILABLE',3),(9,'Fried rice with prawns, squid and fish','https://media.istockphoto.com/id/1303183673/photo/thai-food-fried-rice-with-shrimp-on-plate.webp?a=1&b=1&s=612x612&w=0&k=20&c=hBPKY2Ey_PR5zqICCek9qHhWF1IGuTvL-2F_CrWi7r4=','Seafood Rice',1300,'AVAILABLE',3),(10,'Freshly squeezed orange juice','https://images.unsplash.com/photo-1613478223719-2ab802602423?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Fresh Orange Juice',450,'AVAILABLE',4),(11,'Thick mango smoothie with milk','https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Mango Smoothie',500,'AVAILABLE',4),(12,'Chilled Coca Cola 330ml can','https://images.unsplash.com/photo-1554866585-cd94860890b7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Coca Cola',250,'AVAILABLE',4),(13,'Warm chocolate cake with molten center','https://media.istockphoto.com/id/1346128287/photo/chocolate-fondant-cake-molten-lava-cake.webp?a=1&b=1&s=612x612&w=0&k=20&c=FFvrgxvI0RfEG8-OEb0P8mQRK5log2TEOqSsztBzxZY=','Chocolate Lava Cake',450,'AVAILABLE',5),(14,'3 scoops of creamy vanilla ice cream','https://images.unsplash.com/photo-1628815870980-f416105d89b3?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Vanilla Ice Cream',350,'AVAILABLE',5),(15,'New York style cheesecake with berry topping','https://images.unsplash.com/photo-1596464372839-fd7b1eaea27e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','Cheesecake Slice',990,'AVAILABLE',5);
/*!40000 ALTER TABLE `food_items` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-05 23:20:59
