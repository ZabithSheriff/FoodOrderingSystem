package com.foodorder.repository;

import com.foodorder.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserIdAndHiddenFromUserFalse(Long userId);

    List<Order> findByHiddenFromAdminFalse();

    @Modifying
    @Query("UPDATE Order o SET o.hiddenFromAdmin = true WHERE o.hiddenFromAdmin = false")
    void hideAllFromAdmin();

    @Modifying
    @Query("UPDATE Order o SET o.hiddenFromAdmin = true WHERE o.user.id = :userId AND o.hiddenFromAdmin = false")
    void hideFromAdminByUserId(Long userId);

    @Modifying
    @Query("UPDATE Order o SET o.hiddenFromUser = true WHERE o.user.id = :userId AND o.hiddenFromUser = false")
    void hideFromUserByUserId(Long userId);

    List<Order> findByUserId(Long userId);
}
