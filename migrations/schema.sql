CREATE DATABASE IF NOT EXISTS iot_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE iot_db;

CREATE TABLE IF NOT EXISTS departamentos (
    id_departamento INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(20) NOT NULL,
    torre VARCHAR(20) NOT NULL,
    otros_datos VARCHAR(255)
    );

    CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    estado ENUM('ACTIVO','INACTIVO','BLOQUEADO') DEFAULT 'ACTIVO',
    otros_datos VARCHAR(255),
    role VARCHAR(20) DEFAULT 'OPERADOR'
    );

    CREATE TABLE IF NOT EXISTS sensores (
    id_sensor INT AUTO_INCREMENT PRIMARY KEY,
    codigo_sensor VARCHAR(100) UNIQUE NOT NULL,
    estado ENUM('ACTIVO','INACTIVO','PERDIDO','BLOQUEADO') DEFAULT 'ACTIVO',
    id_departamento INT NOT NULL,
    tipo ENUM('Llavero','Tarjeta') NOT NULL,
    fecha_alta DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_baja DATETIME NULL,
    FOREIGN KEY (id_departamento) REFERENCES departamentos(id_departamento) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS eventos_acceso (
    id_evento INT AUTO_INCREMENT PRIMARY KEY,
    id_sensor INT NOT NULL,
    id_usuario INT NULL,
    tipo_evento ENUM('ACCESO_VALIDO','ACCESO_RECHAZADO','APERTURA_MANUAL','CIERRE_MANUAL') NOT NULL,
    fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    resultado ENUM('PERMITIDO','DENEGADO') NOT NULL,
    FOREIGN KEY (id_sensor) REFERENCES sensores(id_sensor),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);
