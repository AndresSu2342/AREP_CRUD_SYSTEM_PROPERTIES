// src/main/java/com/example/property/PropertyRepository.java
package edu.co.escuelaing.arep.repository;

import edu.co.escuelaing.arep.model.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {
}