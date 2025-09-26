# Sistema CRUD para Gestionar Propiedades - AREP

## Resumen del Proyecto
Este sistema es una aplicación web simple para gestionar propiedades inmobiliarias mediante operaciones CRUD. Los usuarios pueden crear, ver, actualizar y eliminar listados de propiedades con atributos como dirección, precio, tamaño y descripción.

## Arquitectura del Sistema
- **Frontend**: HTML/JS con Fetch API para interactuar con el backend. Validación client-side y feedback básico.
- **Backend**: Spring Boot REST API con endpoints /api/properties (POST, GET, PUT, DELETE). Usa JPA/Hibernate para persistencia.
- **Database**: MySQL instalado en una instancia EC2 separada en AWS para almacenar datos.
- Interacción: Frontend llama al API via HTTP; backend persiste en DB.

<img width="1276" height="921" alt="Image" src="https://github.com/user-attachments/assets/810605e4-5412-4e7c-aa92-a67c1d0e6262" />

## Diseño de Clases
- **Property**: Entidad JPA con ID, address, price, size, description.
- **PropertyRepository**: Extiende JpaRepository para CRUD.
- **PropertyController**: Endpoints REST

<img width="578" height="891" alt="Image" src="https://github.com/user-attachments/assets/497cbb58-e143-4b00-b6d2-b17858271630" />

## Instrucciones de Deployment
1. **Local**:
    - Backend: `mvn spring-boot:run`.
    - Frontend: Abre index.html en un navegador `http://localhost:8080/`.

2. **AWS**:
    - Paso 1: Crear Key Pair (si no tienes uno)
    - Paso 2: Crear Security Groups
      - Para DB EC2 (permite SSH desde tu IP y MySQL 3306 desde IP de backend EC2)
      - Para Backend EC2 (permite SSH y 8080 desde anywhere)

    - Paso 3: Lanza las EC2

    - Paso 4: Instala MySQL en DB EC2

      - SSH: `ssh -i MyKeyPair.pem ec2-user@<ip-db-ec2>`
    
      - Comandos: 
        ```sh
        textsudo dnf update -y
        wget https://dev.mysql.com/get/mysql84-community-release-el9-1.noarch.rpm
        sudo dnf install ./mysql84-community-release-el9-1.noarch.rpm -y
        sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql
        sudo dnf install mysql-community-server -y
        sudo systemctl start mysqld
        sudo systemctl enable mysqld
        sudo grep 'temporary password' /var/log/mysqld.log  # Nota la temp pass
        sudo mysql_secure_installation  # Cambia pass y configura
        ```
    
      - Crea DB y usuario: 
        ```sh
        En MySQL (mysql -u root -p):
        CREATE DATABASE properties_db;
        CREATE USER 'appuser'@'%' IDENTIFIED BY 'tu-password';
        GRANT ALL PRIVILEGES ON properties_db.* TO 'appuser'@'%';
        FLUSH PRIVILEGES;
        ```

   - Paso 5: Deploy Backend en EC2:

     - SSH: `ssh -i MyKeyPair.pem ec2-user@<ip-backend-ec2>`
     
     - Instala Java:
        ```sh
        sudo dnf update -y
        sudo dnf install java-17-amazon-corretto -y
        ```
     - Copia JAR: Desde local `scp -i MyKeyPair.pem target/<tu-jar>.jar ec2-user@<ip-backend-ec2>:/home/ec2-user/`
     - Ejecuta: `nohup java -jar <tu-jar>.jar &`


   - Paso 6: Configura application.properties en backend:
        ```sh
        spring.datasource.url=jdbc:mysql://<ip-db-ec2>:3306/properties_db
        spring.datasource.username=appuser
        spring.datasource.password=tu-password
        ```
     
   - Paso 7: Actualiza frontend apiUrl a `http://<ip-backend-ec2>:8080/api/properties`.

3. Accede frontend localmente apuntando a EC2 IP.

## Screenshots

- Formulario y Lista de Propiedades

<img width="1920" height="943" alt="Image" src="https://github.com/user-attachments/assets/c1cc00f3-f70b-4183-9c8b-0b9a10990696" />

- Creacion

<img width="1920" height="950" alt="Image" src="https://github.com/user-attachments/assets/38db14cd-b4f6-4c54-91b0-dd1a925f6f20" />

<img width="1920" height="1004" alt="Image" src="https://github.com/user-attachments/assets/daefab37-7289-40fe-ad84-5f0f60b04568" />

- Actualización

<img width="1920" height="947" alt="Image" src="https://github.com/user-attachments/assets/0e4da621-6a12-4bea-a42e-5136f146ea8e" />

<img width="1920" height="906" alt="Image" src="https://github.com/user-attachments/assets/f6040b55-e148-4af2-a8ca-70ed074d9086" />

- Eliminación

<img width="1920" height="995" alt="Image" src="https://github.com/user-attachments/assets/bcc3f0dc-3e57-4d96-a1a6-f59bd23a2857" />

<img width="1920" height="993" alt="Image" src="https://github.com/user-attachments/assets/23cc2918-d593-4875-b6bf-afec21fdb82a" />


## Video de Deployment

https://pruebacorreoescuelaingeduco-my.sharepoint.com/:v:/g/personal/cesar_borray-s_mail_escuelaing_edu_co/EXT4pXoFyoFMpDgDdRK8iysBawM5IHDLNF-5XHxCFUP15w?e=OV8F2n&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D